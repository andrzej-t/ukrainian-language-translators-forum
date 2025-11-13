package com.work.ftjub.service;

import com.work.ftjub.domain.*;
import com.work.ftjub.exception.CommentNotFoundException;
import com.work.ftjub.exception.EmptyFieldException;
import com.work.ftjub.exception.PostNotFoundException;
import com.work.ftjub.mapper.CommentMapper;
import com.work.ftjub.repository.CommentRepository;
import com.work.ftjub.utility.Formatter;
import jakarta.validation.ConstraintViolationException;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;
import java.util.Optional;


@Service
@RequiredArgsConstructor
public class CommentService {

    private final UserService userService;
    private final PostService postService;
    private final BlockedCommentService blockedCommentService;
    private final CommentRepository commentRepository;
    private final CommentMapper commentMapper;

    public CommentResponse addComment(Integer postId, String content, String token) throws PostNotFoundException, ConstraintViolationException {
        Comment comment = new Comment();
        IdAndNickname idAndNickname = userService.getUserIdAndNicknameFromToken(token);

        comment.setUserId(idAndNickname.getUserId());
        comment.setPost(postService.getPostById(postId));
        comment.setNickname(idAndNickname.getNickname());
        comment.setContent(content);
        comment.setCreatedAt(Instant.now());
        comment.setBlocked(false);

        postService.updateCommentNumber(postId);

        return commentMapper.mapCommentToCommentResponse(commentRepository.save(comment));
    }

    public CommentResponse getCommentById(Integer commentId) throws CommentNotFoundException {
        try {
            return commentMapper.mapCommentToCommentResponse(commentRepository.findById(commentId).orElseThrow());
        } catch (Exception e) {
            throw new CommentNotFoundException("Comment with id: " + commentId + " was not found in database");
        }
    }

    public List<CommentResponse> getAllCommentsByPostId(Integer postId) {
        return commentMapper.mapCommentListToCommentResponseList(commentRepository.findAllByPostId(postId));
    }

    public void blockComment(Integer commentId) throws CommentNotFoundException {

        Optional<Comment> comment = commentRepository.findById(commentId);

        if (comment.isEmpty()) {
            throw new CommentNotFoundException("Comment with id: " + commentId + " was not found in database");
        }
        blockedCommentService.addBlockedComment(comment.get());

        comment.get().setContent("Treść komentarza została zablokowana");
        comment.get().setBlocked(true);
        commentRepository.save(comment.get());
    }

    public void unblockComment(Integer commentId) throws CommentNotFoundException {

        Optional<Comment> comment = commentRepository.findById(commentId);

        if (comment.isEmpty()) {
            throw new CommentNotFoundException("Comment with id: " + commentId + " was not found in database");
        }

        BlockedComment retrievedComment = blockedCommentService.retrieveComment(comment.get().getUserId(), comment.get().getCreatedAt());

        comment.get().setContent(retrievedComment.getContent());
        comment.get().setBlocked(false);
        commentRepository.save(comment.get());
    }

    public Integer countAllComments() {
        return commentRepository.countAll();
    }

    public String findLast() {

        Instant lastComment = commentRepository.findLast();

        if (null != lastComment) {
            return Formatter.DATE_TIME_FORMATTER.format(commentRepository.findLast());
        }
        return "-";
    }

    public Page<CommentResponse> searchInComments(PageRequestDto dto, String text) {
        Pageable pageable = PageRequest.of(dto.getPageNo(), dto.getPageSize(), Sort.by("createdAt").descending());

        return commentRepository.searchInComments(pageable, text).map(comment -> {
            try {
                return commentMapper.mapCommentToMarkedCommentResponseShort(comment, text);
            } catch (EmptyFieldException e) {
                throw new RuntimeException(e);
            }
        });
    }
}
