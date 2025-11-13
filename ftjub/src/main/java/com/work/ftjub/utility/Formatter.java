package com.work.ftjub.utility;

import com.work.ftjub.constant.Constant;

import java.time.ZoneId;
import java.time.format.DateTimeFormatter;


public class Formatter {

    public static final DateTimeFormatter DATE_TIME_FORMATTER = DateTimeFormatter.ofPattern(Constant.CREATED_AT_FORMAT)
            .withZone(ZoneId.systemDefault());
}
