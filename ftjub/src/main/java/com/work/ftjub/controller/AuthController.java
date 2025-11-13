package com.work.ftjub.controller;

import com.work.ftjub.domain.*;
import com.work.ftjub.exception.DuplicateEmailException;
import com.work.ftjub.exception.DuplicateNicknameException;
import com.work.ftjub.exception.UserNotFoundException;
import com.work.ftjub.service.UserService;
import com.work.ftjub.utility.TokenProvider;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.web.bind.annotation.*;

import static com.work.ftjub.constant.SecurityConstant.*;


@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
@CrossOrigin(value = "*", allowedHeaders = {"Authorization", "Content-Type", "Accept", "Connection", "Accept-Encoding"}, methods = {RequestMethod.POST})
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final TokenProvider tokenProvider;
    private final UserService userService;
    @Value("${jwt.expiration}")
    private Long tokenExpiration;

    @PostMapping("/login")
    public ResponseEntity<JWT> login(@RequestBody @Valid AuthRequest request) throws UserNotFoundException {
        authenticateUser(request.getEmail(), request.getPassword());

        String jwt = tokenProvider.generateJWT(new UserPrincipal(userService.findByEmail(request.getEmail())));

        HttpHeaders headers = new HttpHeaders();
        headers.add(JWT_HEADER, jwt);

        return new ResponseEntity<>(new JWT(jwt, tokenExpiration), headers, HttpStatus.OK);
    }

    private void authenticateUser(String email, String password) {
        authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(email, password));
    }

    @PostMapping("/register")
    public ResponseEntity<ResponseSuccess> register(@RequestBody @Valid User user) throws DuplicateEmailException, DuplicateNicknameException {
        userService.register(user);

        return new ResponseEntity<>(new ResponseSuccess("Na podany e-mail został wysłany link aktywacyjny. Link jest ważny przez 15 minut."), HttpStatus.OK);
    }

    @PostMapping("/logout")
    public ResponseEntity<ResponseSuccess> logout(HttpServletRequest request) {
        userService.logout(request.getHeader("Authorization"));

        return new ResponseEntity<>(new ResponseSuccess("Jesteś wylogowany"), HttpStatus.OK);
    }
}
