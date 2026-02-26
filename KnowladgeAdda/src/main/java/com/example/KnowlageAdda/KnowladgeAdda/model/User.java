package com.example.KnowlageAdda.KnowladgeAdda.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "users")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Username displayed in UI
    private String username;

    // Used for login
    @Column(unique = true)
    private String email;

    // Encrypted password
    private String password;
}
