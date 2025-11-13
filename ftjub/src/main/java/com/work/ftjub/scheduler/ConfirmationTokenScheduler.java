package com.work.ftjub.scheduler;

import com.work.ftjub.repository.ConfirmationTokenRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.time.Instant;

import static com.work.ftjub.constant.Constant.CLEAR_CONFIRMATION_TOKEN_TBL_CRON;


@Component
@RequiredArgsConstructor
public class ConfirmationTokenScheduler {

    private final ConfirmationTokenRepository confirmationTokenRepository;

    @Scheduled(cron = CLEAR_CONFIRMATION_TOKEN_TBL_CRON)
    public void clearConfirmationTokenTbl() {
        confirmationTokenRepository.deleteExpiredConfirmationTokens(Instant.now());
    }
}
