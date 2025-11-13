package com.work.ftjub.controller;

import com.work.ftjub.domain.CommentResponse;
import com.work.ftjub.domain.PageRequestDto;
import com.work.ftjub.exception.CommentNotFoundException;
import com.work.ftjub.exception.PostNotFoundException;
import com.work.ftjub.service.CommentService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequiredArgsConstructor
@CrossOrigin(value = "*", allowedHeaders = {"Authorization", "Content-Type", "Accept", "Connection", "Accept-Encoding"}, methods = {RequestMethod.GET, RequestMethod.POST})
@RequestMapping("/api/v1/comment")
public class CommentController {

    private final CommentService commentService;

    @PostMapping(value = "/add")
    public ResponseEntity<CommentResponse> addComment(@RequestParam Integer postId, @RequestBody String content, @RequestHeader(HttpHeaders.AUTHORIZATION)  String token) throws PostNotFoundException {

        return new ResponseEntity<>(commentService.addComment(postId, content, token), HttpStatus.OK );
    }

    @GetMapping(value = "/get")
    public ResponseEntity<CommentResponse> getComment(@RequestParam Integer commentId) throws CommentNotFoundException {
        return new ResponseEntity<>(commentService.getCommentById(commentId), HttpStatus.OK );
    }

    @GetMapping(value = "/getAllByPost")
    public ResponseEntity<List<CommentResponse>> getAllCommentsByPostId(@RequestParam Integer postId) {
        return new ResponseEntity<>(commentService.getAllCommentsByPostId(postId), HttpStatus.OK );
    }

    @PutMapping(value = "/block")
    public ResponseEntity<?> blockComment(@RequestParam Integer commentId) throws CommentNotFoundException {

        commentService.blockComment(commentId);

        return ResponseEntity.ok().build();
    }

    @PutMapping(value = "/unblock")
    public ResponseEntity<?> unblockPost(@RequestParam Integer commentId) throws CommentNotFoundException {

        commentService.unblockComment(commentId);

        return ResponseEntity.ok().build();
    }

    @PostMapping(value = "/search")
    public ResponseEntity<Page<CommentResponse>> searchInComments(@RequestBody PageRequestDto pageRequestDto, @RequestParam String text) {

        return new ResponseEntity<>(commentService.searchInComments(pageRequestDto, text), HttpStatus.OK);
    }
}
