package com.example.KnowlageAdda.KnowladgeAdda.service;


import com.example.KnowlageAdda.KnowladgeAdda.repository.ArticleRepository;
import com.example.KnowlageAdda.KnowladgeAdda.model.Article;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ArticleService {

    @Autowired
    private ArticleRepository articleRepository;

    public Article save(Article article) {
        return articleRepository.save(article);
    }

    public List<Article> getAll() {
        return articleRepository.findAll();
    }

    public List<Article> searchByTitle(String keyword) {
        return articleRepository.findByTitleContainingIgnoreCase(keyword);
    }

    public void delete(Long id) {
        articleRepository.deleteById(id);
    }
}
