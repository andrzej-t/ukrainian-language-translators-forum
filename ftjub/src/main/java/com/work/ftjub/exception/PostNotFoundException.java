package com.work.ftjub.exception;

import java.io.Serial;


public class PostNotFoundException extends Exception {

    @Serial
    private static final long serialVersionUID = 1L;

    public PostNotFoundException(String message) {
        super(message);
    }
}
