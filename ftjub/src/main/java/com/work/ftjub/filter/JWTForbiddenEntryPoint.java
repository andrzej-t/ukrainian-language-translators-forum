package com.work.ftjub.filter;

import com.work.ftjub.domain.HttpResponse;
import com.work.ftjub.utility.JsonResponseHelper;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.web.authentication.Http403ForbiddenEntryPoint;
import org.springframework.stereotype.Component;

import java.io.IOException;


@Component
public class JWTForbiddenEntryPoint  extends Http403ForbiddenEntryPoint {

    private static final String MESSAGE = " MUSISZ SIĘ ZALOGOWAĆ, ABY SKORZYSTAĆ Z TEGO ZASOBU";

    @Override
    public void commence(HttpServletRequest request, HttpServletResponse response, AuthenticationException arg2) throws IOException {
        HttpResponse httpResponse = new HttpResponse(HttpStatus.FORBIDDEN, HttpStatus.FORBIDDEN.value(), MESSAGE);
        JsonResponseHelper.writeJsonResponse(response, httpResponse, HttpStatus.FORBIDDEN);
    }
}
