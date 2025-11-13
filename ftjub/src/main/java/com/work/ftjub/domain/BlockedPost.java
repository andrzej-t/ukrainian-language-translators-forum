package com.work.ftjub.domain;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;


@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity(name = "BlockedPost")
@Table(name = "blocked_post_tbl")
public class BlockedPost {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private Integer userId;

    private String content;

    private Instant createdAt;

    private Instant blockedAt;
}
