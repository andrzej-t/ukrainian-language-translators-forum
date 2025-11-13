package com.work.ftjub.repository;

import com.work.ftjub.domain.Post;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;


@Repository
public interface PostRepository extends JpaRepository<Post, Integer> {

    @Modifying
    @Transactional
    @Query(
            value = "UPDATE ftju_db.post_tbl SET number_of_comments = number_of_comments + 1 WHERE id = :postId",
            nativeQuery = true
    )
    void updateCommentNumber(Integer postId);

    @Query(value = "SELECT COUNT(*) FROM Post ")
    Integer countAll();

    @Query(value = "SELECT p.createdAt FROM Post  p ORDER BY p.createdAt DESC LIMIT 1")
    Instant findLast();

    @Query(value = "SELECT p FROM Post  p WHERE p.content LIKE %:text%")
    Page<Post> searchInPosts(Pageable pageable, String text);
}
