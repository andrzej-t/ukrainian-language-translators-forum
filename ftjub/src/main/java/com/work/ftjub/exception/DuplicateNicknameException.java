package com.work.ftjub.exception;

import java.io.Serial;


public class DuplicateNicknameException extends Exception {

    @Serial
    private static final long serialVersionUID = 1L;

    public DuplicateNicknameException(String message) {
        super(message);
    }
}
