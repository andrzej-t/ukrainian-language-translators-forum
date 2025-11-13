package com.work.ftjub.domain;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.validator.constraints.Length;

import java.time.Instant;


@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity(name = "Comment")
@Table(name = "comment_tbl")
public class Comment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private Integer userId;

    private String nickname;

    @ManyToOne
    @JoinColumn(name = "post_tbl_id", nullable = false)
    private Post post;

    @Column(length = 1124, nullable = false)
    @NotBlank(message = " KOMENTARZ NIE MOŻE BYĆ PUSTY")
    @Length(min = 2, max = 1124, message = " TREŚĆ KOMENTARZA MUSI MIEĆ OD 2 DO 1124 ZNAKÓW")
    private String content;

    private Instant createdAt;

    private boolean isBlocked;
}
