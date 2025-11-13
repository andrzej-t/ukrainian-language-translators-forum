package com.work.ftjub.service;

import com.work.ftjub.domain.News;
import com.work.ftjub.domain.PageRequestDto;
import com.work.ftjub.repository.NewsRepository;
import lombok.AllArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.time.Instant;


@Service
@AllArgsConstructor
public class NewsService {

    private final NewsRepository newsRepository;

    public void addNews(String picturePath, String content) {
        newsRepository.save(new News(null, picturePath, content, Instant.now()));
    }

    public Page<News> findAllNews(PageRequestDto dto) {

        Pageable pageable = PageRequest.of(dto.getPageNo(), dto.getPageSize(), Sort.by("createdAt").descending());

        return newsRepository.findAll(pageable);
    }

    public Integer countNews() {

        return newsRepository.countAll();
    }
}
