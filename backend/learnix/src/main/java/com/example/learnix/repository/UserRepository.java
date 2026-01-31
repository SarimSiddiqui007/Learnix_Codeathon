package com.example.learnix.repository;

import com.example.learnix.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface UserRepository extends JpaRepository<User, Long> {

    // For leaderboard (sorted by karma)
    List<User> findAllByOrderByKarmaDesc();
}
 