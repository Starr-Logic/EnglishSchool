package com.example.service;
import com.example.entity.Level;
import com.example.repository.LevelRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class LevelService {
    @Autowired private LevelRepository levelRepo;

    public List<Level> getAll() { return levelRepo.findAll(); }
    public Level save(Level l) { return levelRepo.save(l); }
    public Level getById(Long id) { return levelRepo.findById(id).orElse(null); }
    public void delete(Long id) { levelRepo.deleteById(id); }
}
