package com.work.ftjub.exception;

import java.io.Serial;


public class CommentNotFoundException extends Exception {

  @Serial
  private static final long serialVersionUID = 1L;

  public CommentNotFoundException(String message) {
    super(message);
  }
}
