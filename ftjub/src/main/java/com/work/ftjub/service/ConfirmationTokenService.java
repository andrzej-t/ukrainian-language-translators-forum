package com.work.ftjub.service;

import com.work.ftjub.domain.ConfirmationToken;
import com.work.ftjub.repository.ConfirmationTokenRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.Optional;


@Service
@AllArgsConstructor
public class ConfirmationTokenService {

    private final ConfirmationTokenRepository confirmationTokenRepository;

    public void saveConfirmationToken(ConfirmationToken confirmationToken) {
        confirmationTokenRepository.save(confirmationToken);
    }

    public boolean checkIfCanBeActivated(String token) {

        Optional<ConfirmationToken> confirmationToken = confirmationTokenRepository.findByToken(token);

        return confirmationToken.map(value -> value.getValidTo().isAfter(Instant.now())).orElse(false);
    }

    public void deleteByToken(String token) {
        confirmationTokenRepository.deleteByToken(token);
    }
}
