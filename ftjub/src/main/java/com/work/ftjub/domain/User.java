package com.work.ftjub.domain;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.validator.constraints.Length;

import java.util.HashSet;
import java.util.Set;


@Data
@NoArgsConstructor
@Entity(name = "User")
@Table(name = "user_tbl")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(length = 45, nullable = false, unique = true)
    @NotBlank(message = " NAZWA UŻYTKOWNIKA JEST WYMAGANA")
    @Length(min = 2, max = 45, message = " NAZWA UŻYTKOWNIKA MUSI MIEĆ OD 2 DO 45 ZNAKÓW")
    private String nickname;

    @Column(length = 125, nullable = false, unique = true)
    @NotBlank(message = " E-MAIL JEST WYMAGANY")
    @Length(min = 5, max = 125, message = " E-MAIL MUSI MIEĆ OD 5 DO 125 ZNAKÓW")
    @Email(message = " E-MAIL JEST NIEWAŻNY")
    private String email;

    @Column(length = 64, nullable = false)
    @NotBlank(message = " HASŁO JEST WYMAGANE")
    @Length(min = 5, max = 64, message = " HASŁ MUSI MIEĆ OD 5 DO 64 ZNAKÓW")
    private String password;

    private boolean isEnabled;

    private boolean isNonLocked;
    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(
            name = "user_tbl_role_tbl",
            joinColumns = @JoinColumn(name = "user_tbl_id"),
            inverseJoinColumns = @JoinColumn(name = "role_tbl_id")
    )
    private Set<Role> roles = new HashSet<>();

    public User(Integer id, String nickname, String email, String password, boolean isEnabled, boolean isNonLocked, Role role) {
        this.id = id;
        this.nickname = nickname;
        this.email = email;
        this.password = password;
        this.isEnabled = isEnabled;
        this.isNonLocked = isNonLocked;
        this.roles.add(role);
    }
}
