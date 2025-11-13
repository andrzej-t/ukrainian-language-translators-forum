package com.work.ftjub.domain;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;


@AllArgsConstructor
@Getter
@Setter
public class ContactForm {

    @NotBlank(message = " NAZWA UŻYTKOWNIKA JEST WYMAGANA")
    private String name;

    @Email(message = "  E-MAIL JEST NIEPOPRAWNY")
    @NotBlank(message = " E-MAIL JEST WYMAGANY")
    private String email;

    @NotBlank(message = " WIADOMOŚĆ NIE MOŻE BYĆ PUSTA")
    private String content;
}
