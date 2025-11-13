package com.work.ftjub.exception;

import java.io.Serial;


public class DuplicateEmailException extends Exception {

    @Serial
    private static final long serialVersionUID = 1L;

    public DuplicateEmailException(String message) {
        super(message);
    }
}
