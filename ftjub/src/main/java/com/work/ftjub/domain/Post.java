package com.work.ftjub.domain;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.validator.constraints.Length;

import java.time.Instant;
import java.util.List;


@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity(name = "Post")
@Table(name = "post_tbl")
public class Post {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private Integer userId;

    private String nickname;

    @Column(length = 1124, nullable = false)
    @NotBlank(message = " POST NIE MOŻE BYĆ PUSTY")
    @Length(min = 2, max = 1124, message = " TREŚĆ POSTA MUSI MIEĆ OD 2 DO 1124 ZNAKÓW")
    private String content;

    private Instant createdAt;

    private Integer numberOfComments;

    private boolean isBlocked;

    @OneToMany(mappedBy = "post")
    @Transient
    private List<Comment> relatedComments;
}
