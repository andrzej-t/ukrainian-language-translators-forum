package com.work.ftjub.scheduler;

import com.work.ftjub.repository.RestoreTokenRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.time.Instant;

import static com.work.ftjub.constant.Constant.CLEAR_RESTORE_TOKEN_TBL_CRON;


@Component
@RequiredArgsConstructor
public class RestoreTokenScheduler {

    private final RestoreTokenRepository restoreTokenRepository;

    @Scheduled(cron = CLEAR_RESTORE_TOKEN_TBL_CRON)
    public void clearConfirmationTokenTbl() {
        restoreTokenRepository.deleteExpiredRestoreTokens(Instant.now());
    }
}
