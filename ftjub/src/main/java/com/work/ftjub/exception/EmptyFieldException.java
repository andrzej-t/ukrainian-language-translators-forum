package com.work.ftjub.exception;

import java.io.Serial;


public class EmptyFieldException extends Exception {

    @Serial
    private static final long serialVersionUID = 1L;

    public EmptyFieldException(String message) {
        super(message);
    }
}
