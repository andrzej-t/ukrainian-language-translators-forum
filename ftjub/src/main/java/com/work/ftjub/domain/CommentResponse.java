package com.work.ftjub.domain;

import lombok.AllArgsConstructor;
import lombok.Getter;


@AllArgsConstructor
@Getter
public class CommentResponse {

    private Integer id;
    private Integer postId;
    private String nickname;
    private String content;
    private String createdAt;
}
