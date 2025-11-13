package com.work.ftjub.domain;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;


@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class AuthRequest {

    @Email(message = "  E-MAIL JEST NIEPOPRAWNY")
    @NotBlank(message = " E-MAIL JEST WYMAGANY")
    private String email;
    @NotBlank(message = " HASŁO JEST WYMAGANE")
    private String password;
}
