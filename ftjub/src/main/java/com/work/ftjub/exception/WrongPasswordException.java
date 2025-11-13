package com.work.ftjub.exception;

import java.io.Serial;


public class WrongPasswordException extends Exception {

  @Serial
  private static final long serialVersionUID = 1L;

  public WrongPasswordException(String message) {
    super(message);
  }
}
