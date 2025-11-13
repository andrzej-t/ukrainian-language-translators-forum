package com.work.ftjub.domain;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.http.HttpStatus;

import java.util.Date;


@NoArgsConstructor
@Getter
@Setter
public class HttpResponse {

    private Date timeStamp;
    private HttpStatus status;
    private int statusCode;
    private String message;

    public HttpResponse(HttpStatus status, int statusCode, String message) {
        this.timeStamp = new Date();
        this.status = status;
        this.statusCode = statusCode;
        this.message = message;
    }
}
