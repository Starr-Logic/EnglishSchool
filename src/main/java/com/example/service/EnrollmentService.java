package com.example.service;
import com.example.entity.Enrollment;
import com.example.repository.EnrollmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class EnrollmentService {
    @Autowired
    private EnrollmentRepository enrollmentRepo;

    public List<Enrollment> getAll() { return enrollmentRepo.findAll(); }
    public Enrollment save(Enrollment e) { return enrollmentRepo.save(e); }
    public void delete(Long id) { enrollmentRepo.deleteById(id); }

    // មុខងារសម្រាប់ Dashboard (Task 14 - Point 2)
    public long countTotalStudents() { return enrollmentRepo.count(); }

    public Double calculateTotalRevenue() {
        return enrollmentRepo.findAll().stream()
                .mapToDouble(Enrollment::getPrice)
                .sum();
    }
}
