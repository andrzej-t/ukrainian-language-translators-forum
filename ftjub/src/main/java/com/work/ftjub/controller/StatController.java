package com.work.ftjub.controller;

import com.work.ftjub.service.StatService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/api/v1/stat")
@RequiredArgsConstructor
@CrossOrigin(value = "*", allowedHeaders = {"Authorization", "Content-Type", "Accept", "Connection", "Accept-Encoding"}, methods = {RequestMethod.GET})
public class StatController {

    private final StatService statService;

    @GetMapping
    public ResponseEntity<String> getAbout() {

        return new ResponseEntity<>(statService.getStatistics(), HttpStatus.OK);
    }
}
