package com.example.KnowlageAdda.KnowladgeAdda.model;


import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "articles")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Article {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Article title
    private String title;

    // Rich text content
    @Lob
    private String content;

    // AI-generated summary
    private String summary;

    // Category (Frontend, Backend, etc.)
    private String category;

    // Author relationship (Many articles → one user)
    @ManyToOne
    @JoinColumn(name = "author_id")
    private User author;

    // Many-to-many tags
    @ManyToMany
    @JoinTable(
            name = "article_tags",
            joinColumns = @JoinColumn(name = "article_id"),
            inverseJoinColumns = @JoinColumn(name = "tag_id")
    )
    private List<Tag> tags;

    private LocalDateTime createdAt = LocalDateTime.now();
    private LocalDateTime updatedAt = LocalDateTime.now();
}
