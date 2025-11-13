package com.work.ftjub.repository;

import com.work.ftjub.domain.ConfirmationToken;
import jakarta.transaction.Transactional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.Instant;
import java.util.Optional;


@Repository
public interface ConfirmationTokenRepository extends JpaRepository<ConfirmationToken, String> {

    Optional<ConfirmationToken> findByToken(String token);

    @Modifying
    @Transactional
    @Query(
            value = "DELETE FROM ftju_db.confirmation_token_tbl WHERE valid_to < :now",
            nativeQuery = true
    )
    void deleteExpiredConfirmationTokens(Instant now);

    @Modifying
    @Transactional
    @Query(
            value = "DELETE FROM ftju_db.confirmation_token_tbl WHERE token = :token",
            nativeQuery = true
    )
    void deleteByToken(String token);
}
