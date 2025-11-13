package com.work.ftjub.service;

import com.work.ftjub.domain.Role;
import com.work.ftjub.domain.User;
import com.work.ftjub.exception.DuplicateEmailException;
import com.work.ftjub.exception.UserNotFoundException;
import com.work.ftjub.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.NoSuchElementException;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;


@ExtendWith(MockitoExtension.class)
public class UserServiceTest {

    @InjectMocks
    private UserService service;
    @Mock
    private UserRepository userRepository;
    private User user;
    private User editor;
    private User admin;

    @BeforeEach
    void init() {
        user = new User(null,"User1", "user1@com", "password", true, true, new Role(1));
        editor = new User(null,"Editor1", "editor1@com", "password", true, true, new Role(2));
        admin = new User(null,"Admin1", "admin1@com", "password", true, true, new Role(3));
    }

    @Test
    void listAllUsersTest() {
        when(userRepository.findAll()).thenReturn(List.of(user, editor, admin));

        List<User> userList = service.listAllUsers();

        assertNotNull(userList);
        assertEquals(3, userList.size());
    }

    @Test
    void saveNewUserTest() {
        when(userRepository.save(any(User.class))).thenReturn(admin);

        User savedUser = userRepository.save(admin);

        assertNotNull(savedUser);
        assertEquals(admin.getEmail(), savedUser.getEmail());
    }

    @Test
    void saveNewUserWithExceptionTest() {
        String email = admin.getEmail();
        user.setEmail(email);
        when(userRepository.findByEmail(email)).thenReturn(admin);

        assertThrows(DuplicateEmailException.class, () -> service.saveNewUser(user));
    }

    @Test
    void updateUserTest() throws UserNotFoundException {
        user.setId(1);
        when(userRepository.save(any(User.class))).thenReturn(user);
        when(userRepository.findById(anyInt())).thenReturn(Optional.of(user));

        User savedUser = userRepository.save(user);
        savedUser.setNickname("Nick");
        User updatedUser = service.updateUser(savedUser);

        assertNotNull(updatedUser);
        assertEquals("Nick", updatedUser.getNickname());
    }

    @Test
    void updateUserWithNoIdTest() {
        assertThrows(UserNotFoundException.class, () -> service.updateUser(user));
    }

    @Test
    void updateUserWithWrongIdTest() {
        user.setId(1);
        when(userRepository.save(any(User.class))).thenReturn(user);
        when(userRepository.findById(1)).thenReturn(Optional.empty());

        User savedUser = userRepository.save(user);
        savedUser.setNickname("Nick");

        assertThrows(UserNotFoundException.class, () -> service.updateUser(user));
    }

    @Test
    void getUserTest() throws UserNotFoundException {
        Integer id = 1;
        when(userRepository.findById(id)).thenReturn(Optional.of(admin));

        User findedUser = service.getUser(id);

        assertNotNull(findedUser);
        assertEquals(admin.getEmail(), findedUser.getEmail());
    }

    @Test
    void getUserWithExceptionTest() {
        Integer id = 10;
        when(userRepository.findById(id)).thenReturn(Optional.empty());

        assertThrows(UserNotFoundException.class, () -> service.getUser(id));
    }

    @Test
    void deleteUserTest() throws UserNotFoundException {
        Integer id = 1;
        when(userRepository.findById(id)).thenReturn(Optional.of(admin));
        doNothing().when(userRepository).deleteById(id);

        service.deleteUser(id);

        verify(userRepository, times(1)).deleteById(id);
    }

    @Test
    void deleteUserWithExceptionTest() {
        Integer id = 1;
        when(userRepository.findById(id)).thenReturn(Optional.empty());

        assertThrows(UserNotFoundException.class, () -> service.deleteUser(id));
    }

    @Test
    void findUserByEmailTest() throws UserNotFoundException {
        String email = admin.getEmail();
        when(userRepository.findByEmail(email)).thenReturn(admin);

        User findedUser = service.findByEmail(email);

        assertNotNull(findedUser);
    }

    @Test
    void findUserByEmailWithExceptionTest() {
        String email = "email@gmail.com";
        when(userRepository.findByEmail(email)).thenThrow(new NoSuchElementException());

        assertThrows(UserNotFoundException.class, () -> service.findByEmail(email));
    }
}
