package com.work.ftjub.repository;

import com.work.ftjub.domain.News;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;


@Repository
public interface NewsRepository extends JpaRepository<News, Integer> {

    @Query(value = "SELECT COUNT(*) FROM News")
    Integer countAll();
}
