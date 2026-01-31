package com.example.learnix.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class LearnixTestController {

    @GetMapping("/api/learnix/skills")
    public List<String> getLearningSkills() {
        return List.of(
                "Java",
                "Spring Boot",
                "REST APIs",
                "Git & GitHub",
                "Problem Solving"
        );
    }
}
