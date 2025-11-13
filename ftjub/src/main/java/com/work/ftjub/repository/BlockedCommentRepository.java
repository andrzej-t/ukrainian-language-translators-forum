package com.work.ftjub.repository;

import com.work.ftjub.domain.BlockedComment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.Instant;
import java.util.List;


@Repository
public interface BlockedCommentRepository  extends JpaRepository<BlockedComment, Integer> {

    @Query(value = "SELECT bc FROM BlockedComment bc WHERE bc.userId =:userId AND bc.createdAt =:createdAt")
    List<BlockedComment> retrieveComment(Integer userId, Instant createdAt);
}
