package com.work.ftjub.controller;

import com.work.ftjub.domain.User;
import com.work.ftjub.exception.DuplicateEmailException;
import com.work.ftjub.exception.DuplicateNicknameException;
import com.work.ftjub.exception.UserNotFoundException;
import com.work.ftjub.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.net.URI;
import java.util.List;


@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/user")
@CrossOrigin(value = "*", allowedHeaders = {"Authorization", "Content-Type", "Accept", "Connection", "Accept-Encoding"}, methods = {RequestMethod.GET})
public class UserController {

    private final UserService userService;

    @GetMapping
    public ResponseEntity<List<User>> listAllUsers() {
        List<User> userList = userService.listAllUsers();
        if (userList.isEmpty()) {
            return ResponseEntity.noContent().build();
        }

        return new ResponseEntity<>(userList, HttpStatus.OK);
    }

    @GetMapping("/{id}")
    public ResponseEntity<User> getUser(@PathVariable("id") Integer id) throws UserNotFoundException {

        return new ResponseEntity<>(userService.getUser(id), HttpStatus.OK);
    }

    @PostMapping
    public ResponseEntity<User> saveNewUser(@RequestBody @Valid User user) throws DuplicateEmailException, DuplicateNicknameException {
        User savedUser = userService.saveNewUser(user);

        URI uri = ServletUriComponentsBuilder.fromCurrentRequestUri().path("/{id}").buildAndExpand(savedUser.getId()).toUri();

        return ResponseEntity.created(uri).body(savedUser);
    }

    @PutMapping
    public ResponseEntity<User> updateUser(@RequestBody @Valid User user) throws UserNotFoundException {

        return new ResponseEntity<>(userService.updateUser(user), HttpStatus.OK);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteUser(@PathVariable("id") Integer id) throws UserNotFoundException {
        userService.deleteUser(id);

        return ResponseEntity.noContent().build();
    }

    @GetMapping("/confirm")
    public ResponseEntity<String> confirmMail(@RequestParam("token") String token, @RequestParam("email") String email) {

        return new ResponseEntity<>(userService.confirmUser(token, email), HttpStatus.OK);
    }
}
