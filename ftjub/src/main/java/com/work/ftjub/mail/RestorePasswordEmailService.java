package com.work.ftjub.mail;

import com.work.ftjub.exception.EmailException;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.MailSendException;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.nio.charset.StandardCharsets;


@Service
public class RestorePasswordEmailService implements EmailSender {

    private final static Logger LOGGER = LoggerFactory
            .getLogger(RestorePasswordEmailService.class);
    private final JavaMailSender mailSender;
    @Value("${spring.mail.username}")
    private String ftjuMailbox;

    @Autowired
    public RestorePasswordEmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    @Override
    @Async
    public void send(String to, String email) {
        try {
            to = new String(to.getBytes(StandardCharsets.UTF_8), StandardCharsets.ISO_8859_1);
            MimeMessage mimeMessage = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(mimeMessage, "utf-8");
            helper.setText(email, true);
            helper.setTo(to);
            helper.setSubject("FTJU odzyskiwanie hasła");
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
}
