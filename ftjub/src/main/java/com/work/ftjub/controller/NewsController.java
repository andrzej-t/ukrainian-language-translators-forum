package com.work.ftjub.controller;

import com.work.ftjub.domain.News;
import com.work.ftjub.domain.PageRequestDto;
import com.work.ftjub.service.NewsService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/api/v1/news")
@RequiredArgsConstructor
@CrossOrigin(value = "*", allowedHeaders = {"Authorization", "Content-Type", "Accept", "Connection", "Accept-Encoding"}, methods = {RequestMethod.GET, RequestMethod.POST})
public class NewsController {

    private final NewsService newsService;

    @PostMapping(value = "/add", consumes = MediaType.TEXT_HTML_VALUE)
    public void addNews(@RequestParam String picturePath, @RequestBody String content) {
        newsService.addNews(picturePath, content);
    }

    @PostMapping(value = "/all")
    public ResponseEntity<Page<News>> findAllNews(@RequestBody PageRequestDto pageRequestDto) {

        return new ResponseEntity<>(newsService.findAllNews(pageRequestDto), HttpStatus.OK);
    }
}
