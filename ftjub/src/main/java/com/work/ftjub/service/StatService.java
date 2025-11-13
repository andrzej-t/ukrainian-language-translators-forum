package com.work.ftjub.service;

import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;


@Service
@AllArgsConstructor
public class StatService {

    private final UserService userService;
    private final PostService postService;
    private final CommentService commentService;
    private final NewsService newsService;
    public String getStatistics() {
        return "<p style=\"background-color: #f8f9fa; padding: 10px\"> " +
                "<b>STATYSTYKI:</b> <br><br>" +
                "Użytkownicy: <b>" + userService.countAllUsers() + "</b><br><br>" +
                "Liczba postów: <b>" + postService.countAllPosts() + "</b><br><br>" +
                "Ostatni post: <b>" + postService.findLast() +  "</b><br><br>" +
                "Liczba komentarzy: <b>" + commentService.countAllComments() + "</b><br><br>" +
                "Ostatni komentarz: <b>" + commentService.findLast() + "</b><br><br>" +
                "Aktualności: <b>" + newsService.countNews() + "</b><br><br>" +
                "</p>";
    }
}
