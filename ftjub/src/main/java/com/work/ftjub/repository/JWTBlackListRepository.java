package com.work.ftjub.repository;

import com.work.ftjub.domain.JWTBlackList;
import jakarta.transaction.Transactional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;


@Repository
public interface JWTBlackListRepository extends JpaRepository<JWTBlackList, String> {

    @Modifying
    @Transactional
    @Query(
            value = "DELETE FROM ftju_db.jwt_black_list_tbl WHERE expire_date < NOW()",
            nativeQuery = true
    )
    void deleteExpiredTokens();
}
