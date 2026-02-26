package com.example.KnowlageAdda.KnowladgeAdda.repository;

import com.example.KnowlageAdda.KnowladgeAdda.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    // Find user by email for login
    Optional<User> findByEmail(String email);
}
