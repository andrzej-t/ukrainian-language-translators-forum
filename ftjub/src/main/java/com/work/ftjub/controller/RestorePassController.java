package com.work.ftjub.controller;

import com.work.ftjub.domain.AuthRequest;
import com.work.ftjub.domain.ResponseSuccess;
import com.work.ftjub.exception.UserNotFoundException;
import com.work.ftjub.mail.RestorePasswordEmailService;
import com.work.ftjub.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/api/v1/pass")
@RequiredArgsConstructor
@CrossOrigin(value = "*", allowedHeaders = {"Authorization", "Content-Type", "Accept", "Connection", "Accept-Encoding"}, methods = {RequestMethod.GET, RequestMethod.POST})
public class RestorePassController {

    private final RestorePasswordEmailService restorePasswordEmailService;
    private final UserService userService;

    @PostMapping("/email")
    public ResponseEntity<ResponseSuccess> sendMailWithRestorePassLink(@RequestBody @Valid AuthRequest request) throws UserNotFoundException {

        restorePasswordEmailService.send(request.getEmail(), userService.restorePass(request.getEmail(), request.getPassword()));

        return new ResponseEntity<>(new ResponseSuccess("Aby dokończyś zmianę hasła kliknij w link aktywacyjny wysłany na podany e-mail."), HttpStatus.OK);
    }

    @GetMapping("/restore")
    public ResponseEntity<String> restoreConfirmedPass(@RequestParam String token) {

        return new ResponseEntity<>(userService.restoreConfirmedPass(token), HttpStatus.OK);
    }
}
