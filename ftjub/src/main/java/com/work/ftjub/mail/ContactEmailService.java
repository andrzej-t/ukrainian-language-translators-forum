package com.work.ftjub.mail;

import com.work.ftjub.domain.ContactForm;
import com.work.ftjub.exception.EmailException;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.MailSendException;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;


@Service
public class ContactEmailService implements EmailSender {

    private final static Logger LOGGER = LoggerFactory
            .getLogger(ConfirmationEmailService.class);
    private final JavaMailSender mailSender;
    @Value("${spring.mail.username}")
    private String ftjuMailbox;

    public ContactEmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }


    @Override
    @Async
    public void send(String to, String email) {
        try {
            to = ftjuMailbox;
            MimeMessage mimeMessage = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(mimeMessage, "utf-8");
            helper.setText(email, true);
            helper.setTo(to);
            helper.setSubject("Wiadomość od użytkownika FTJU");
            helper.setFrom(ftjuMailbox);
            try {
                mailSender.send(mimeMessage);
            } catch (MailSendException e) {
                throw new EmailException("");
            }
        } catch (MessagingException | MailSendException e) {
            LOGGER.error("Nie udało się wysłać wiadomości ", e);
            throw new EmailException(e.getMessage());
        }
    }

    public void sendMailFromUser(ContactForm contactForm) {

        send(contactForm.getEmail(), buildEmail(contactForm.getName(), contactForm.getEmail(), contactForm.getContent()));
    }

    private String buildEmail(String name, String email, String content) {
        return "<b>Nazwa użytkownika:</b> " + name + "<b><br><br>E-mail:</b> " + email + "<b><br><br>Wiadomość:</b> " + content;
    }
}
