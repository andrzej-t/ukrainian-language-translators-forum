package com.work.ftjub.controller;

import com.work.ftjub.domain.ContactForm;
import com.work.ftjub.domain.ResponseSuccess;
import com.work.ftjub.mail.ContactEmailService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/api/v1/mail")
@RequiredArgsConstructor
@CrossOrigin(value = "*", allowedHeaders = {"Authorization", "Content-Type", "Accept", "Connection", "Accept-Encoding"}, methods = {RequestMethod.POST})
public class MailController {

    private final ContactEmailService contactEmailService;

    @PostMapping("/send")
    public ResponseEntity<ResponseSuccess> sendMailFromUser(@RequestBody @Valid ContactForm contactForm) {

        contactEmailService.sendMailFromUser(contactForm);

        return new ResponseEntity<>(new ResponseSuccess("Wiadomość została wysłana."), HttpStatus.OK);
    }
}
