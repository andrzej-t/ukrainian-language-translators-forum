package com.work.ftjub.mapper;

import com.work.ftjub.constant.Constant;
import com.work.ftjub.domain.Post;
import com.work.ftjub.domain.PostResponse;
import com.work.ftjub.exception.EmptyFieldException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.ZoneId;
import java.time.format.DateTimeFormatter;


@Service
@RequiredArgsConstructor
public class PostMapper {
    DateTimeFormatter formatter = DateTimeFormatter.ofPattern(Constant.CREATED_AT_FORMAT)
            .withZone(ZoneId.systemDefault());

    public PostResponse mapPostToPostResponseShort(final Post post) {

        return  new PostResponse(
                post.getId(),
                post.getNickname(),
                shortenContent(post.getContent()),
                formatter.format(post.getCreatedAt()),
                post.getNumberOfComments()
        );
    }

    public PostResponse mapPostToMarkedPostResponseShort(final Post post, String text) throws EmptyFieldException {

        if (text.isEmpty()) {
            throw new EmptyFieldException("Uzupełnij wyszukiwaną treść");
        }

        return  new PostResponse(
                post.getId(),
                post.getNickname(),
                shortenContent(post.getContent().replaceAll(text, "<mark><b>".concat(text).concat("</b></mark>"))),
                formatter.format(post.getCreatedAt()),
                post.getNumberOfComments()
        );
    }

    public PostResponse mapPostToPostResponseLong(final Post post) {

        return  new PostResponse(
                post.getId(),
                post.getNickname(),
                post.getContent(),
                formatter.format(post.getCreatedAt()),
                post.getNumberOfComments()
        );
    }

    private String shortenContent(String content) {
        if (content.length() > 54) {
            return content.substring(0, 53).concat("...");
        } else {
            return content;
        }
    }
}
