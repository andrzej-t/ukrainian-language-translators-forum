package com.work.ftjub.service;

import com.work.ftjub.domain.BlockedPost;
import com.work.ftjub.domain.Post;
import com.work.ftjub.repository.BlockedPostRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.Instant;


@Service
@RequiredArgsConstructor
public class BlockedPostService {

    private final BlockedPostRepository blockedPostRepository;

    public void addBlockedPost(Post post) {

        BlockedPost blockedPost = new BlockedPost();

        blockedPost.setUserId(post.getUserId());
        blockedPost.setContent(post.getContent());
        blockedPost.setCreatedAt(post.getCreatedAt());
        blockedPost.setBlockedAt(Instant.now());

        blockedPostRepository.save(blockedPost);
    }

    public BlockedPost retrievePost(Integer userId, Instant createdAt) {

        return blockedPostRepository.retrievePost(userId, createdAt).getFirst();
    }
}
