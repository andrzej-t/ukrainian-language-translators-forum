package com.work.ftjub.repository;

import com.work.ftjub.domain.BlockedPost;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.Instant;
import java.util.List;


@Repository
public interface BlockedPostRepository extends JpaRepository<BlockedPost, Integer> {

    @Query(value = "SELECT bp FROM BlockedPost bp WHERE bp.userId =:userId AND bp.createdAt =:createdAt")
    List<BlockedPost> retrievePost(Integer userId, Instant createdAt);
}
