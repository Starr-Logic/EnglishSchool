package com.example.repository;

import com.example.entity.Level;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface LevelRepository extends JpaRepository<Level, Long> {
    List<Level> findByLevelNameContainingIgnoreCase(String name);
}
