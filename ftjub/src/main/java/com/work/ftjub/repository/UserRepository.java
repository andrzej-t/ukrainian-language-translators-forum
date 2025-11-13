package com.work.ftjub.repository;

import com.work.ftjub.domain.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;


@Repository
public interface UserRepository extends JpaRepository<User, Integer> {

    User findByEmail(String email);

    User findByNickname(String nickname);

    @Query(value = "SELECT COUNT(*) FROM User WHERE isEnabled = true ")
    Integer countAll();

    @Modifying
    @Transactional
    @Query(value = "UPDATE ftju_db.user_tbl SET is_enabled = 1 WHERE email = :email", nativeQuery = true)
    void enableUser(String email);

    @Modifying
    @Transactional
    @Query(value = "UPDATE ftju_db.user_tbl SET password = :password WHERE email = :email", nativeQuery = true)
    void updatePassword(String email, String password);
}
