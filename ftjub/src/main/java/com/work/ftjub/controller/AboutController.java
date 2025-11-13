package com.work.ftjub.controller;

import com.work.ftjub.service.AboutService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/api/v1/about")
@RequiredArgsConstructor
@CrossOrigin(value = "*", allowedHeaders = {"Authorization", "Content-Type", "Accept", "Connection", "Accept-Encoding"}, methods = {RequestMethod.GET})
public class AboutController {

    private final AboutService aboutService;

    @GetMapping
    public ResponseEntity<String> getAbout(@RequestParam String id) {

        return new ResponseEntity<>(aboutService.getAbout(id), HttpStatus.OK);
    }

    @PostMapping(value = "/set", consumes = MediaType.TEXT_HTML_VALUE)
    public ResponseEntity<?> setAbout(@RequestParam String id, @RequestBody String content) {
        aboutService.setAbout(id, content);

        return ResponseEntity.noContent().build();
    }
}
