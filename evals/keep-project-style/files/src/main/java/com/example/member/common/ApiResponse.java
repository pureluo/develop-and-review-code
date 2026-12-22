package com.example.member.common;

public record ApiResponse<T>(boolean success, String msg, T result) {

  public static <T> ApiResponse<T> ok(T result) {
    return new ApiResponse<>(true, "ok", result);
  }

  public static <T> ApiResponse<T> fail(String msg) {
    return new ApiResponse<>(false, msg, null);
  }
}
