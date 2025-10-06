// src/main/java/com/healthcare/repository/DoctorRepository.java
package com.pankaj.e_healthcare_backend.repository;

import com.pankaj.e_healthcare_backend.entity.Doctor;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

/**
 * Repository interface for Doctor entity
 * Extends JpaRepository to inherit basic CRUD operations
 * Custom methods for specific business queries
 */
@Repository
public interface DoctorRepository extends JpaRepository<Doctor, Long> {
    
    // Spring Data JPA automatically implements these based on method names
    Optional<Doctor> findByEmail(String email);
    
    List<Doctor> findBySpecialization(String specialization);
    
    List<Doctor> findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCase(
            String firstName, String lastName);
    
    // Custom JPQL query for complex searches
    @Query("SELECT d FROM Doctor d WHERE " +
           "LOWER(d.specialization) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(d.firstName) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(d.lastName) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    List<Doctor> searchDoctors(@Param("keyword") String keyword);
    
    boolean existsByEmail(String email);
    boolean existsByLicenseNumber(String licenseNumber);
}
