package com.work.ftjub.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;


@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity(name = "RestoreToken")
@Table(name = "restore_token_tbl")
public class RestoreToken {

    @Id
    @Column(length = 125, nullable = false, unique = true)
    private String email;
    @Column(length = 64, nullable = false)
    private String password;
    @Column(length = 250, nullable = false, unique = true)
    private String token;
    private Instant validTo;
}
