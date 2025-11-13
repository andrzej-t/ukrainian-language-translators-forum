package com.work.ftjub.service;

import com.work.ftjub.domain.*;
import com.work.ftjub.exception.EmptyFieldException;
import com.work.ftjub.exception.PostNotFoundException;
import com.work.ftjub.mapper.PostMapper;
import com.work.ftjub.repository.PostRepository;
import com.work.ftjub.utility.Formatter;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.Optional;


@Service
@RequiredArgsConstructor
public class PostService {

    private final UserService userService;
    private final BlockedPostService blockedPostService;
    private final PostRepository postRepository;
    private final PostMapper postMapper;

    public Post getPostById(Integer postId) throws PostNotFoundException {

        try {
            return postRepository.findById(postId).orElseThrow();
        } catch (Exception e) {
            throw new PostNotFoundException("Post with id: " + postId + " was not found in database");
        }
    }

    public void updateCommentNumber(Integer postId) {
        postRepository.updateCommentNumber(postId);
    }

    public Page<PostResponse> getAllPostResponses(PageRequestDto dto) {
        Pageable pageable = PageRequest.of(dto.getPageNo(), dto.getPageSize(), Sort.by("createdAt").descending());

        return postRepository.findAll(pageable).map(postMapper::mapPostToPostResponseShort);
    }

    public PostResponse createPost(Post postFromForm, String token) {

        IdAndNickname idAndNickname = userService.getUserIdAndNicknameFromToken(token);

        postFromForm.setUserId(idAndNickname.getUserId());
        postFromForm.setNickname(idAndNickname.getNickname());
        postFromForm.setCreatedAt(Instant.now());
        postFromForm.setNumberOfComments(0);
        postFromForm.setBlocked(false);

        return postMapper.mapPostToPostResponseShort(postRepository.save(postFromForm));
    }

    public void blockPost(Integer postId) throws PostNotFoundException {

        Optional<Post> post = postRepository.findById(postId);

        if (post.isEmpty()) {
            throw new PostNotFoundException("Post with id: " + postId + " was not found in database");
        }
        blockedPostService.addBlockedPost(post.get());

        post.get().setContent("Treść posta została zablokowana. ");
        post.get().setBlocked(true);
        postRepository.save(post.get());
    }

    public void unblockPost(Integer postId) throws PostNotFoundException {

        Optional<Post> post = postRepository.findById(postId);

        if (post.isEmpty()) {
            throw new PostNotFoundException("Post with id: " + postId + " was not found in database");
        }
        BlockedPost retrievedPost = blockedPostService.retrievePost(post.get().getUserId(), post.get().getCreatedAt());

        post.get().setContent(retrievedPost.getContent());
        post.get().setBlocked(false);
        postRepository.save(post.get());
    }

    public Integer countAllPosts() {
        return postRepository.countAll();
    }

    public String findLast() {
        Instant lastPost = postRepository.findLast();

        if (null != lastPost) {
            return Formatter.DATE_TIME_FORMATTER.format(postRepository.findLast());
        }
        return "-";
    }

    public Page<PostResponse> searchInPosts(PageRequestDto dto, String text) {
        Pageable pageable = PageRequest.of(dto.getPageNo(), dto.getPageSize(), Sort.by("createdAt").descending());

        return postRepository.searchInPosts(pageable, text).map(post -> {
            try {
                return postMapper.mapPostToMarkedPostResponseShort(post, text);
            } catch (EmptyFieldException e) {
                throw new RuntimeException(e);
            }
        });
    }
}
