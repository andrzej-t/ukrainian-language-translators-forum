package com.work.ftjub.utility;

import com.auth0.jwt.JWT;
import com.auth0.jwt.algorithms.Algorithm;
import com.work.ftjub.domain.UserPrincipal;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.stereotype.Component;

import java.time.Instant;

import static com.work.ftjub.constant.SecurityConstant.AUTHORITIES;


@Component
@Getter
@RequiredArgsConstructor
public class TokenProvider {

    @Value("${jwt.expiration}")
    private Long jwtExpiration;
    @Value("${jwt.secret}")
    private String jwtSecret;

    public String generateJWT(UserPrincipal userPrincipal) {
        String[] claims = getClaims(userPrincipal);

        return createToken(userPrincipal, claims);
    }

    private String createToken(UserPrincipal userPrincipal, String[] claims) {

        return JWT.create()
                .withSubject(userPrincipal.getUsername())
                .withArrayClaim(AUTHORITIES, claims)
                .withIssuedAt(Instant.now())
                .withExpiresAt(Instant.now().plusSeconds(jwtExpiration))
                .sign(Algorithm.HMAC512(jwtSecret));
    }

    private String[] getClaims(UserPrincipal userPrincipal) {

        return userPrincipal.getAuthorities()
                .stream()
                .map(GrantedAuthority::getAuthority)
                .toArray(String[]::new);
    }
}
