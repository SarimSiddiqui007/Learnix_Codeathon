package com.example.learnix.service;

import com.example.learnix.model.User;
import com.example.learnix.repository.UserRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public User createUser(String name, String email) {
        User user = new User();
        user.setName(name);
        user.setEmail(email);
        user.setKarma(0);
        user.setBadges("");

        return userRepository.save(user);
    }

    public User getUserById(Long id) {
        return userRepository.findById(id).orElse(null);
    }

    public User updateSkills(Long userId, String skillsLearning, String skillsTeaching) {
    User user = userRepository.findById(userId).orElse(null);

    if (user == null) {
        return null;
    }

    user.setSkillsLearning(skillsLearning);
    user.setSkillsTeaching(skillsTeaching);

    return userRepository.save(user);
}

public User getDashboard(Long userId) {
    return userRepository.findById(userId).orElse(null);
}

public User completeSession(Long userId) {
    User user = userRepository.findById(userId).orElse(null);

    if (user == null) {
        return null;
    }

    // Increase karma
    int newKarma = user.getKarma() + 10;
    user.setKarma(newKarma);

    // Badge logic (simple & hackathon-friendly)
    String badges = user.getBadges() == null ? "" : user.getBadges();

    if (newKarma >= 30 && !badges.contains("Active Learner")) {
        badges += "Active Learner, ";
    }

    if (newKarma >= 50 && !badges.contains("Top Mentor")) {
        badges += "Top Mentor, ";
    }

    user.setBadges(badges);

    return userRepository.save(user);
}

public List<User> getLeaderboard() {
    return userRepository.findAllByOrderByKarmaDesc();
}





}
