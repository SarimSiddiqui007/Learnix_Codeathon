package com.example.learnix.model;

import jakarta.persistence.*;

@Entity
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    private String email;

    @Column(name = "skills_learning", columnDefinition = "TEXT")
    private String skillsLearning;

    @Column(name = "skills_teaching", columnDefinition = "TEXT")
    private String skillsTeaching;

    private int karma;

    @Column(columnDefinition = "TEXT")
    private String badges;

    // ----- Constructors -----

    public User() {
        // default constructor (REQUIRED by JPA)
    }

    public User(String name, String email) {
        this.name = name;
        this.email = email;
        this.karma = 0;
    }

    // ----- Getters and Setters -----

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getSkillsLearning() {
        return skillsLearning;
    }

    public void setSkillsLearning(String skillsLearning) {
        this.skillsLearning = skillsLearning;
    }

    public String getSkillsTeaching() {
        return skillsTeaching;
    }

    public void setSkillsTeaching(String skillsTeaching) {
        this.skillsTeaching = skillsTeaching;
    }

    public int getKarma() {
        return karma;
    }

    public void setKarma(int karma) {
        this.karma = karma;
    }

    public String getBadges() {
        return badges;
    }

    public void setBadges(String badges) {
        this.badges = badges;
    }
}
