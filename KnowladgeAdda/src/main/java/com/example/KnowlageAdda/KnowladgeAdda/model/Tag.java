package com.example.KnowlageAdda.KnowladgeAdda.model;


import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "tags")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Tag {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Tag name (React, Java, etc.)
    @Column(unique = true)
    private String name;
}
