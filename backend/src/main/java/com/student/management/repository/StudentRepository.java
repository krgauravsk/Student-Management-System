package com.student.management.repository;

import com.student.management.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {

    // Custom query method derived from method name by Spring Data JPA
    boolean existsByEmail(String email);

    Optional<Student> findByEmail(String email);
}
