package com.work.ftjub.repository;

import com.work.ftjub.domain.Comment;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.Instant;
import java.util.List;


@Repository
public interface CommentRepository  extends JpaRepository<Comment, Integer> {

    @Query(value = "SELECT c FROM Comment c WHERE c.post.id =:postId")
    List<Comment> findAllByPostId(Integer postId);

    @Query(value = "SELECT COUNT(*) FROM Comment")
    Integer countAll();

    @Query(value = "SELECT c.createdAt FROM Comment c ORDER BY c.createdAt DESC LIMIT 1")
    Instant findLast();

    @Query(value = "SELECT c FROM Comment c WHERE c.content LIKE %:text%")
    Page<Comment> searchInComments(Pageable pageable, String text);
}
