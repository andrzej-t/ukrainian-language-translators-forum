package com.work.ftjub.repository;

import com.work.ftjub.domain.Role;
import com.work.ftjub.domain.User;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;


@DataJpaTest
class UserRepositoryTest {

    @Autowired
    private RoleRepository roleRepository;
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private PasswordEncoder passwordEncoder;

    @Test
    void saveAllTest() {
        String password = "password";
        String encodedPassword = passwordEncoder.encode(password);
        User user = new User(1,"User2", "user2@com", encodedPassword, true, true, new Role(1));
        User editor = new User(2,"Editor2", "editor2@com", encodedPassword, true, true, new Role(2));
        User admin = new User(3,"Admin2", "admin2@com", encodedPassword, true, true, new Role(3));
        List<User> savedUsers = userRepository.saveAll(List.of(user, editor, admin));

        assertNotNull(savedUsers);
        assertEquals(3, savedUsers.size());
    }

    @Test
    void listAllTest() {
        String password = "password";
        String encodedPassword = passwordEncoder.encode(password);
        roleRepository.saveAll(List.of(new Role("USER"), new Role("EDITOR"), new Role("ADMIN")));
        User user = new User(1,"User1", "user1@com", encodedPassword, true, true, new Role(1));
        User editor = new User(2,"Editor1", "editor1@com", encodedPassword, true, true, new Role(2));
        User admin = new User(3,"Admin1", "admin1@com", encodedPassword, true, true, new Role(3));
        userRepository.saveAll(List.of(user, editor, admin));

        List<User> userList = userRepository.findAll();

        assertNotNull(userList);
        assertEquals(7, userList.size());
    }

    @Test
    void getUserTest() {
        String password = "password";
        String encodedPassword = passwordEncoder.encode(password);
        User user = new User(1,"User1", "user1@com", encodedPassword, true, true, new Role(1));
        User editor = new User(2,"Editor1", "editor1@com", encodedPassword, true, true, new Role(2));
        User admin = new User(3,"Admin1", "admin1@com", encodedPassword, true, true, new Role(3));
        List<User> userList = userRepository.saveAll(List.of(user, editor, admin));

        User expectedUser = userRepository.findById(userList.get(0).getId()).orElseThrow();
        User expectedEditor = userRepository.findById(userList.get(1).getId()).orElseThrow();
        User expectedAdmin = userRepository.findById(userList.get(2).getId()).orElseThrow();

        assertNotNull(expectedUser);
        assertNotNull(expectedEditor);
        assertNotNull(expectedAdmin);
    }


    @Test
    void updateTest() {
        String password = "password";
        String encodedPassword = passwordEncoder.encode(password);
        User user = new User(1,"User1", "user1@com", encodedPassword, true, true, new Role(1));
        User testUser = userRepository.save(user);
        User savedUser = userRepository.findById(testUser.getId()).orElseThrow();
        savedUser.setNickname("Nick");

        User updatedUser = userRepository.save(savedUser);

        assertEquals("Nick", updatedUser.getNickname());

    }

    @Test
    void deleteUserTest() {
        String password = "password";
        String encodedPassword = passwordEncoder.encode(password);
        User user = new User(1,"User1", "user1@com", encodedPassword, true, true, new Role(1));
        User savedUser = userRepository.save(user);
        userRepository.deleteById(savedUser.getId());

        Optional<User> expectedUser = userRepository.findById(savedUser.getId());

        assertFalse(expectedUser.isPresent());
    }

    @Test
    void findByEmailTest() {
        String password = "password";
        String encodedPassword = passwordEncoder.encode(password);
        User user = new User(1,"User1", "user1@com", encodedPassword, true, true, new Role(1));
        userRepository.save(user);

        User userByEmail = userRepository.findByEmail(user.getEmail());

        assertNotNull(userByEmail);
    }
}
