package com.msmp.common;

public class Constants {
    public static final String API_V1 = "/api/v1";
    
    public static class ErrorCodes {
        public static final String VALIDATION_ERROR = "ERR_VAL_001";
        public static final String UNAUTHORIZED = "ERR_AUTH_001";
        public static final String FORBIDDEN = "ERR_AUTH_002";
        public static final String NOT_FOUND = "ERR_GEN_001";
        public static final String INTERNAL_SERVER_ERROR = "ERR_GEN_002";
    }
}
