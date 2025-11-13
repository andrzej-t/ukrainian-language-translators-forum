package com.work.ftjub.mapper;

import com.work.ftjub.domain.Comment;
import com.work.ftjub.domain.CommentResponse;
import com.work.ftjub.exception.EmptyFieldException;
import com.work.ftjub.utility.Formatter;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;


@Service
@RequiredArgsConstructor
public class CommentMapper {

    public CommentResponse mapCommentToCommentResponse(final Comment comment) {

        return new CommentResponse(
                comment.getId(),
                comment.getPost().getId(),
                comment.getNickname(),
                comment.getContent(),
                Formatter.DATE_TIME_FORMATTER.format(comment.getCreatedAt())
        );
    }

    public CommentResponse mapCommentToMarkedCommentResponseShort(final Comment comment, String text) throws EmptyFieldException {

        if (text.isEmpty()) {
            throw new EmptyFieldException("Uzupełnij wyszukiwaną treść");
        }

        return new CommentResponse(
                comment.getId(),
                comment.getPost().getId(),
                comment.getNickname(),
                shortenContent(comment.getContent().replaceAll(text, "<mark><b>".concat(text).concat("</b></mark>"))),
                Formatter.DATE_TIME_FORMATTER.format(comment.getCreatedAt())
        );
    }

    public List<CommentResponse> mapCommentListToCommentResponseList(List<Comment> commentList) {

        return commentList.stream()
                .map(this::mapCommentToCommentResponse)
                .collect(Collectors.toList());
    }

    private String shortenContent(String content) {
        if (content.length() > 54) {
            return content.substring(0, 53).concat("...");
        } else {
            return content;
        }
    }
}
