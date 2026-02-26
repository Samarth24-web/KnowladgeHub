package com.example.KnowlageAdda.KnowladgeAdda.service;

import org.springframework.stereotype.Service;

@Service
public class AiService {

    // Mock AI content improvement
    public String improveContent(String content) {
        return "✨ Improved Content:\n" + content;
    }

    // Generate summary (first 100 chars)
    public String generateSummary(String content) {
        if (content.length() < 100) return content;
        return content.substring(0, 100) + "...";
    }

    // Suggest title
    public String suggestTitle(String content) {
        return "Suggested: " + content.substring(0, Math.min(20, content.length()));
    }
}
