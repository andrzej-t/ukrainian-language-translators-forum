package com.work.ftjub.service;

import com.work.ftjub.domain.*;
import com.work.ftjub.exception.DuplicateEmailException;
import com.work.ftjub.exception.DuplicateNicknameException;
import com.work.ftjub.exception.UserNotFoundException;
import com.work.ftjub.mail.ConfirmationEmailService;
import com.work.ftjub.repository.JWTBlackListRepository;
import com.work.ftjub.repository.UserRepository;
import com.work.ftjub.utility.TokenVerifier;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.*;


@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JWTBlackListRepository jwtBlackListRepository;
    private final TokenVerifier tokenVerifier;
    private final ConfirmationEmailService confirmationEmailService;
    private final ConfirmationTokenService confirmationTokenService;
    private final RestoreTokenService restoreTokenService;
    private final EmailBuilder emailBuilder;
    @Value("${ftju.domain}")
    private String domain;
    @Value("${token.register.expiration}")
    private String registerExpiration;
    @Value("${token.restore.expiration}")
    private String restoreExpiration;
    @Value("${ftju.confirm.path}")
    private String confirmPath;
    @Value("${ftju.restore.path}")
    private String restorePath;

    public List<User> listAllUsers() {
        return userRepository.findAll();
    }

    public User saveNewUser(User userInForm) throws DuplicateEmailException, DuplicateNicknameException {

        checkDuplicateEmail(userInForm.getEmail());
        checkDuplicateNickname(userInForm.getNickname());
        encodePassword(userInForm);

        return userRepository.save(userInForm);
    }

    public User updateUser(User userInForm) throws UserNotFoundException {
        boolean doesContainId = userInForm.getId() != null;

        if (doesContainId) {
            userRepository.findById(userInForm.getId()).orElseThrow(() -> new UserNotFoundException("Nie można odnaleźć użytkownika z podanym id: " + userInForm.getId()));
        } else {
            throw new UserNotFoundException("Nie można odnaleźć użytkownika z podanym id: null");
        }

        return userRepository.save(userInForm);
    }

    private void checkDuplicateEmail(String email) throws DuplicateEmailException {

        User user = userRepository.findByEmail(email);

        if (user != null) {
            throw new DuplicateEmailException("Email: " + email + " już jest w użyciu. Proszę wybrać inny adres");
        }
    }

    private void checkDuplicateNickname(String nickname) throws DuplicateNicknameException {

        User user = userRepository.findByNickname(nickname);

        if (user != null) {
            throw new DuplicateNicknameException("Nazwa użytkownika: " + nickname + " jest już zajęta. Proszę wybrać inną");
        }
    }

    public User getUser(Integer userId) throws UserNotFoundException {
        try {
            return userRepository.findById(userId).orElseThrow();
        } catch (NoSuchElementException e) {
            throw new UserNotFoundException("Nie można odnaleźć użytkownika z podanym id: " + userId);
        }
    }

    public void deleteUser(Integer userId) throws UserNotFoundException {
        Optional<User> user = userRepository.findById(userId);

        if (user.isEmpty()) {
            throw new UserNotFoundException("Nie można odnaleźć użytkownika z podanym id: " + userId);
        }
        userRepository.deleteById(userId);
    }

    public User findByEmail(String email) throws UserNotFoundException {
        try {
            return userRepository.findByEmail(email);
        } catch (Exception e) {
            throw new UserNotFoundException("Nie można odnaleźć użytkownika z podanym adresem: " + email);
        }
    }

    public void register(User user) throws DuplicateEmailException, DuplicateNicknameException {

        checkDuplicateEmail(user.getEmail());
        checkDuplicateNickname(user.getNickname());
        setUserDetails(user);
        encodePassword(user);
        user.setEnabled(false);
        userRepository.save(user);

        String token = UUID.randomUUID().toString();

        String confirmationLink = domain + confirmPath + token + "&email=" + user.getEmail();
        confirmationTokenService.saveConfirmationToken(new ConfirmationToken(user.getEmail(), token, Instant.now().plusSeconds(Long.parseLong(registerExpiration))));
        confirmationEmailService.send(user.getEmail(), emailBuilder.buildRegistrationEmail(user.getNickname(), confirmationLink));
    }

    private void encodePassword(User user) {
        String encodedPassword = passwordEncoder.encode(user.getPassword());
        user.setPassword(encodedPassword);
    }

    //TODO: make possible set different roles
    private void setUserDetails(User user) {
        user.setEnabled(true);
        user.setNonLocked(true);
        user.getRoles().add(new Role(1));
    }

    public void logout(String token) {

        if (!token.isEmpty()) {
            jwtBlackListRepository.save(new JWTBlackList(token.substring(7), getExpiresAt(token)));
        }
    }

    private Date getExpiresAt(String token) {
        return tokenVerifier.verifyToken().verify(token.substring(7)).getExpiresAt();
    }

    public IdAndNickname getUserIdAndNicknameFromToken(String token) {
        User user = userRepository.findByEmail(tokenVerifier.verifyToken().verify(token.substring(7)).getSubject());

        return new IdAndNickname(user.getId(), user.getNickname());
    }

    public Integer countAllUsers() {
        return userRepository.countAll();
    }

    public void enableUser(String email) {
        userRepository.enableUser(email);
    }

    public String confirmUser(String token, String email) {

        if (confirmationTokenService.checkIfCanBeActivated(token)) {
            enableUser(email);
            confirmationTokenService.deleteByToken(token);

            return "Aktywowałeś swoje konto użytkownika. Możesz się teraz zalogować w serwisie.";
        }
        return "Niestety nie udało się aktywować konta. Spróbuj zarejestrować się jeszcze raz.";
    }

    public String restorePass(String email, String pass) throws UserNotFoundException {

        String token = UUID.randomUUID().toString();
        String confirmationLink = domain + restorePath + token;

        if (userRepository.findByEmail(email) == null) {
            throw new UserNotFoundException("Nie ma użytkownika z podanym adresem e-mail");
        }

        restoreTokenService.saveRestoreToken(new RestoreToken(email, passwordEncoder.encode(pass), token, Instant.now().plusSeconds(Long.parseLong(restoreExpiration))));

        return emailBuilder.buildRestorePassEmail(email, confirmationLink);
    }

    public String restoreConfirmedPass(String token) {
        Optional<RestoreToken> restoreToken = restoreTokenService.findByToken(token);
        if (restoreToken.isPresent()) {
            userRepository.updatePassword(restoreToken.get().getEmail(), restoreToken.get().getPassword());
            restoreTokenService.deleteByToken(token);

            return "Hasło zostało zmienione";
        }

        return "Nie udało się zmienić hasła. Spróbuj ponownie.";
    }
}
