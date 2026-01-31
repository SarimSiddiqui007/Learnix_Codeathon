package com.example.learnix.controller;

import com.example.learnix.model.User;
import com.example.learnix.service.UserService;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.List;

@RestController
@RequestMapping("/api/user")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/login")
    public User login(@RequestBody Map<String, String> request) {
        String name = request.get("name");
        String email = request.get("email");

        return userService.createUser(name, email);
    }

    @PostMapping("/{id}/skills")
public User updateSkills(
        @PathVariable Long id,
        @RequestBody Map<String, String> request
) {
    String skillsLearning = request.get("skillsLearning");
    String skillsTeaching = request.get("skillsTeaching");

    return userService.updateSkills(id, skillsLearning, skillsTeaching);
}

@GetMapping("/{id}/dashboard")
public User getDashboard(@PathVariable Long id) {
    return userService.getDashboard(id);
}

@PostMapping("/{id}/complete-session")
public User completeSession(@PathVariable Long id) {
    return userService.completeSession(id);
}

@RestController
@RequestMapping("/api")
public class LeaderboardController {

    private final UserService userService;

    public LeaderboardController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/leaderboard")
    public List<User> getLeaderboard() {
        return userService.getLeaderboard();
    }
}



}
