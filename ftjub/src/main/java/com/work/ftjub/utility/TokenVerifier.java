package com.work.ftjub.utility;

import com.auth0.jwt.JWT;
import com.auth0.jwt.JWTVerifier;
import com.auth0.jwt.algorithms.Algorithm;
import com.auth0.jwt.exceptions.JWTVerificationException;
import com.work.ftjub.repository.JWTBlackListRepository;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.Date;
import java.util.Set;
import java.util.stream.Collectors;

import static com.work.ftjub.constant.SecurityConstant.*;


@Component
public class TokenVerifier {

    @Value("${jwt.secret}")
    private String jwtSecret;
    private final JWTBlackListRepository jwtBlackListRepository;

    @Autowired
    public TokenVerifier(JWTBlackListRepository jwtBlackListRepository) {
        this.jwtBlackListRepository = jwtBlackListRepository;
    }

    public void verifyTokenAndBuildAuthentication(String token, HttpServletRequest request) {

        if (null != token) {
            String subject = verifyToken().verify(token).getSubject();

            if (isTokenValid(token, subject)) {
                Set<SimpleGrantedAuthority> grantedAuthorities = getGrantedAuthorities(token);
                UsernamePasswordAuthenticationToken authentication = buildAuthentication(request, subject, grantedAuthorities);
                SecurityContextHolder.getContext().setAuthentication(authentication);
            } else {
                SecurityContextHolder.clearContext();
            }
        } else {
            SecurityContextHolder.clearContext();
        }
    }

    private static UsernamePasswordAuthenticationToken buildAuthentication(HttpServletRequest request, String subject, Set<SimpleGrantedAuthority> grantedAuthorities) {
        UsernamePasswordAuthenticationToken authentication = new UsernamePasswordAuthenticationToken(subject, request, grantedAuthorities);
        authentication.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
        return authentication;
    }

    private Set<SimpleGrantedAuthority> getGrantedAuthorities(String token) {
        String[] claims = verifyToken().verify(token).getClaim(AUTHORITIES).asArray(String.class);

        return Arrays.stream(claims).map(SimpleGrantedAuthority::new).collect(Collectors.toSet());
    }

    private boolean isTokenValid(String token, String subject) {
        if (token == null || token.isEmpty()) {
            throw new IllegalArgumentException(TOKEN_REQUIRED);
        } else if (subject == null || subject.isEmpty()) {
            throw new IllegalArgumentException(SUBJECT_REQUIRED);
        } else if (jwtBlackListRepository.findById(token).isPresent()) {
            throw new IllegalArgumentException(TOKEN_REQUIRED);
        }
        return !isTokenExpired(token);
    }

    private boolean isTokenExpired(String token) {
        Date expiresAt = verifyToken().verify(token).getExpiresAt();

        return expiresAt.before(new Date());
    }

    public JWTVerifier verifyToken() {
        try {
            Algorithm algorithm = Algorithm.HMAC512(jwtSecret);

            return JWT.require(algorithm).build();
        } catch (JWTVerificationException e) {
            throw new JWTVerificationException(TOKEN_CAN_NOT_BE_VERIFIED);
        }
    }
}
