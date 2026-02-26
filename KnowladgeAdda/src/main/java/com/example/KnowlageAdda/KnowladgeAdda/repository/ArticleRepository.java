package com.example.KnowlageAdda.KnowladgeAdda.repository;


import com.example.KnowlageAdda.KnowladgeAdda.model.Article;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ArticleRepository extends JpaRepository<Article, Long> {

    // Find articles by category
    List<Article> findByCategory(String category);

    // Search by title
    List<Article> findByTitleContainingIgnoreCase(String keyword);
}
