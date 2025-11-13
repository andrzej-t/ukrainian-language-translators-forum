package com.work.ftjub.service;

import com.work.ftjub.domain.User;
import com.work.ftjub.domain.UserPrincipal;
import com.work.ftjub.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;


@Service
@RequiredArgsConstructor
public class UserDetailsService implements org.springframework.security.core.userdetails.UserDetailsService {

    private final UserRepository userRepository;

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        User user = userRepository.findByEmail(email);

        if (user == null) {
            throw  new UsernameNotFoundException("Authentication error: User with E-mail: " + email + " could not be found.");
        }

        return new UserPrincipal(user);
    }
}
