package com.work.ftjub.controller;

import com.work.ftjub.domain.PageRequestDto;
import com.work.ftjub.domain.Post;
import com.work.ftjub.domain.PostResponse;
import com.work.ftjub.exception.PostNotFoundException;
import com.work.ftjub.mapper.PostMapper;
import com.work.ftjub.service.PostService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;


@RestController
@RequiredArgsConstructor
@CrossOrigin(value = "*", allowedHeaders = {"Authorization", "Content-Type", "Accept", "Connection", "Accept-Encoding"}, methods = {RequestMethod.GET, RequestMethod.POST})
@RequestMapping("/api/v1/post")
public class PostController {

    private final PostService postService;
    private final PostMapper postMapper;

    @GetMapping(value = "/get")
    public ResponseEntity<PostResponse> getPost(@RequestParam Integer postId) throws PostNotFoundException {
        return new ResponseEntity<>(postMapper.mapPostToPostResponseLong(postService.getPostById(postId)), HttpStatus.OK );
    }

    @PostMapping(value = "/search")
    public ResponseEntity<Page<PostResponse>> searchInPosts(@RequestBody PageRequestDto pageRequestDto, @RequestParam String text) {

        return new ResponseEntity<>(postService.searchInPosts(pageRequestDto,text), HttpStatus.OK );
    }

    @PostMapping(value = "/getAll")
    public ResponseEntity<Page<PostResponse>> getAllPosts(@RequestBody PageRequestDto pageRequestDto) {
        return new ResponseEntity<>(postService.getAllPostResponses(pageRequestDto), HttpStatus.OK );
    }

    @PostMapping(value = "/create")
    public ResponseEntity<PostResponse> createPost(@RequestBody @Valid Post post, @RequestHeader(HttpHeaders.AUTHORIZATION) String token) {
        return new ResponseEntity<>(postService.createPost(post, token), HttpStatus.OK );
    }

    @PutMapping(value = "/block")
    public ResponseEntity<?> blockPost(@RequestParam Integer postId) throws PostNotFoundException {

        postService.blockPost(postId);

        return ResponseEntity.ok().build();
    }

    @PutMapping(value = "/unblock")
    public ResponseEntity<?> unblockPost(@RequestParam Integer postId) throws PostNotFoundException {

        postService.unblockPost(postId);

        return ResponseEntity.ok().build();
    }
}
