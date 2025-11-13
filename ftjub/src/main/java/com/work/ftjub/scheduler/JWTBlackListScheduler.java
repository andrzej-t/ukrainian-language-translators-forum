package com.work.ftjub.scheduler;

import com.work.ftjub.repository.JWTBlackListRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import static com.work.ftjub.constant.Constant.CLEAR_BLACK_LIST_CRON;


@Component
@RequiredArgsConstructor
public class JWTBlackListScheduler {

    private final JWTBlackListRepository jwtBlackListRepository;

    @Scheduled(cron = CLEAR_BLACK_LIST_CRON)
    public void clearJWTBlackList() {
        jwtBlackListRepository.deleteExpiredTokens();
    }
}
