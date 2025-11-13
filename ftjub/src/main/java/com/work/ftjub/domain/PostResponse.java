package com.work.ftjub.domain;

import lombok.AllArgsConstructor;
import lombok.Getter;


@AllArgsConstructor
@Getter
public class PostResponse {

    private Integer postId;
    private String nickname;
    private String content;
    private String createdAt;
    private Integer numberOfComments;
}
