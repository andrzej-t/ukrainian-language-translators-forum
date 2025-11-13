package com.work.ftjub.service;

import com.work.ftjub.domain.BlockedComment;
import com.work.ftjub.domain.Comment;
import com.work.ftjub.repository.BlockedCommentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.Instant;


@Service
@RequiredArgsConstructor
public class BlockedCommentService {

    private final BlockedCommentRepository blockedCommentRepository;

    public void addBlockedComment(Comment comment) {

        BlockedComment blockedComment = new BlockedComment();

        blockedComment.setUserId(comment.getUserId());
        blockedComment.setContent(comment.getContent());
        blockedComment.setCreatedAt(comment.getCreatedAt());
        blockedComment.setBlockedAt(Instant.now());

        blockedCommentRepository.save(blockedComment);
    }

    public BlockedComment retrieveComment(Integer userId, Instant createdAt) {

        return blockedCommentRepository.retrieveComment(userId, createdAt).getFirst();
    }
}
