package com.example.KnowlageAdda.KnowladgeAdda.controller;

import com.example.KnowlageAdda.KnowladgeAdda.model.Article;
import com.example.KnowlageAdda.KnowladgeAdda.service.AiService;
import com.example.KnowlageAdda.KnowladgeAdda.service.ArticleService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/articles")
@CrossOrigin
public class ArticleController {

    @Autowired
    private ArticleService articleService;

    @Autowired
    private AiService aiService;

    // Create article
    @PostMapping
    public Article create(@RequestBody Article article) {
        article.setSummary(aiService.generateSummary(article.getContent()));
        return articleService.save(article);
    }

    // Get all articles
    @GetMapping
    public List<Article> getAll() {
        return articleService.getAll();
    }

    // Search
    @GetMapping("/search")
    public List<Article> search(@RequestParam String keyword) {
        return articleService.searchByTitle(keyword);
    }

    // Delete
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        articleService.delete(id);
    }

    // AI Improve
    @PostMapping("/ai/improve")
    public String improve(@RequestBody String content) {
        return aiService.improveContent(content);
    }
}
