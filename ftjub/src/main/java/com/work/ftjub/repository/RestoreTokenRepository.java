package com.work.ftjub.repository;

import com.work.ftjub.domain.RestoreToken;
import jakarta.transaction.Transactional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.Instant;
import java.util.Optional;


@Repository
public interface RestoreTokenRepository extends JpaRepository<RestoreToken, String> {

    Optional<RestoreToken> findByToken(String token);

    @Modifying
    @Transactional
    @Query(
            value = "DELETE FROM ftju_db.restore_token_tbl WHERE valid_to < :now",
            nativeQuery = true
    )
    void deleteExpiredRestoreTokens(Instant now);

    @Modifying
    @Transactional
    @Query(
            value = "DELETE FROM ftju_db.restore_token_tbl WHERE token = :token",
            nativeQuery = true
    )
    void deleteByToken(String token);
}
