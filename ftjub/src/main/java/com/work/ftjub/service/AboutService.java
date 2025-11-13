package com.work.ftjub.service;

import com.work.ftjub.domain.About;
import com.work.ftjub.repository.AboutRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;


@Service
@AllArgsConstructor
public class AboutService {

    private final AboutRepository aboutRepository;

    public String getAbout(String id) {

        return aboutRepository.findById(id).orElse(new About()).getContent();
    }

    public void setAbout(String id, String content) {
        aboutRepository.save(new About(id, content));
    }
}
