package com.work.ftjub.service;

import com.work.ftjub.domain.RestoreToken;
import com.work.ftjub.repository.RestoreTokenRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Optional;


@Service
@AllArgsConstructor
public class RestoreTokenService {

    private final RestoreTokenRepository restoreTokenRepository;
    public void saveRestoreToken(RestoreToken restoreToken) {

        restoreTokenRepository.save(restoreToken);
    }

    public Optional<RestoreToken> findByToken(String token) {

        return restoreTokenRepository.findByToken(token);
    }

    public void deleteByToken(String token) {
        restoreTokenRepository.deleteByToken(token);
    }
}
