package com.work.ftjub.repository;

import com.work.ftjub.domain.Role;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.jdbc.AutoConfigureTestDatabase;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.test.annotation.Rollback;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;


@DataJpaTest
@AutoConfigureTestDatabase(replace= AutoConfigureTestDatabase.Replace.NONE)
@Rollback(value = false)
class RoleRepositoryTest {

    @Autowired
    private RoleRepository roleRepository;

    @Test
    void saveAllTest() {
        Role admin = new Role("ROLE_1");
        Role editor = new Role("ROLE_2");
        Role user = new Role("ROLE_3");

        List<Role> savedRoles = roleRepository.saveAll(List.of(admin, editor, user));

        assertNotNull(savedRoles);
        assertEquals(3, savedRoles.size());
    }
}
