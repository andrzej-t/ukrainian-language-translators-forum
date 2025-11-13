package com.work.ftjub.constant;


public class SecurityConstant {

    public static final String AUTHORITIES = "authorities";
    public static final String TOKEN_CAN_NOT_BE_VERIFIED = "Token can not be verified";
    public static final String TOKEN_REQUIRED = "Token is required";
    public static final String SUBJECT_REQUIRED = "Subject is required";
    public static final String[] PUBLIC_URLS = {"/api/v1/pass/restore", "/api/v1/pass/email", "/auth/logout", "/auth/login", "/auth/register", "/api/v1/about", "/api/v1/news", "/api/v1/contact",
            "/api/v1/post/get", "/api/v1/post/getAll", "/api/v1/comment/get", "/api/v1/post/search",  "/api/v1/comment/search", "/api/v1/comment/getAllByPost", "/api/v1/news/all",
            "/api/v1/user/confirm", "/api/v1/stat"};
    public static final String JWT_PREFIX = "Bearer ";
    public static final String OPTIONS_METHOD = "OPTIONS";
    public static final String JWT_HEADER = "JWT";
}