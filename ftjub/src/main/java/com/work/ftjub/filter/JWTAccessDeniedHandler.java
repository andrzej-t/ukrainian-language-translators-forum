package com.work.ftjub.filter;

import com.work.ftjub.domain.HttpResponse;
import com.work.ftjub.utility.JsonResponseHelper;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.web.access.AccessDeniedHandler;
import org.springframework.stereotype.Component;

import java.io.IOException;


@Component
public class JWTAccessDeniedHandler implements AccessDeniedHandler {
    private static final String MESSAGE = " NIE POSIADASZ WYSTARCZAJĄCYCH UPRAWNIEŃ, ABY KORZYSTAĆ Z TEGO ZASOBU";

    @Override
    public void handle(HttpServletRequest request, HttpServletResponse response, AccessDeniedException accessDeniedException) throws IOException {
        HttpResponse httpResponse = new HttpResponse(HttpStatus.UNAUTHORIZED, HttpStatus.UNAUTHORIZED.value(), MESSAGE);
        JsonResponseHelper.writeJsonResponse(response, httpResponse, HttpStatus.UNAUTHORIZED);
    }
}
