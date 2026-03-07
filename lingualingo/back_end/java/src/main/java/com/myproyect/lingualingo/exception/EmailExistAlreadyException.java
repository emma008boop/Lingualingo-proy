package com.myproyect.lingualingo.exception;

public class EmailExistAlreadyException extends RuntimeException {
  public EmailExistAlreadyException(String message) {
    super(message);
  }
}
