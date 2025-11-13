package com.work.ftjub.domain;

import lombok.Getter;
import lombok.RequiredArgsConstructor;
import lombok.Setter;
import org.springframework.stereotype.Component;

import java.time.Instant;


@RequiredArgsConstructor
@Getter
@Setter
@Component
public class JWT {
    private String jwt;
    private Instant expirationDate;

    public JWT(String jwt, Long tokenExpiration) {
        this.jwt = jwt;
        this.expirationDate = Instant.now().plusSeconds(tokenExpiration);
    }
}
