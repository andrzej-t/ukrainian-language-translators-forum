package com.work.ftjub.utility;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.work.ftjub.domain.HttpResponse;
import jakarta.servlet.ServletOutputStream;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;

import java.io.IOException;


public class JsonResponseHelper {

    public static void writeJsonResponse(HttpServletResponse response, HttpResponse httpResponse, HttpStatus httpStatus) throws IOException {
        setResponseHeader(response, httpStatus);
        writeResponse(response, httpResponse);
    }

    private static void writeResponse(HttpServletResponse response, HttpResponse httpResponse) throws IOException {
        ServletOutputStream  outputStream = response.getOutputStream();

        ObjectMapper objectMapper = new ObjectMapper();
        objectMapper.writeValue(outputStream, httpResponse);

        outputStream.flush();
    }

    private static void setResponseHeader(HttpServletResponse response, HttpStatus httpStatus) {
        response.setContentType(MediaType.APPLICATION_JSON_VALUE);
        response.setStatus(httpStatus.value());
    }
}
