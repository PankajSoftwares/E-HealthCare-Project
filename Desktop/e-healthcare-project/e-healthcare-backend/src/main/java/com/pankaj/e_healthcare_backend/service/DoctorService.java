// src/main/java/com/healthcare/service/DoctorService.java
package com.pankaj.e_healthcare_backend.service;

import com.pankaj.e_healthcare_backend.entity.Doctor;
import com.pankaj.e_healthcare_backend.repository.DoctorRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

/**
 * Service class for Doctor business operations
 * Contains business logic and coordinates with repository layer
 * Uses @Transactional for database transaction management
 */
@Service
@RequiredArgsConstructor // Lombok: generates constructor for final fields
@Slf4j // Lombok: generates logger field
@Transactional(readOnly = true) // Default to read-only transactions
public class DoctorService {
    
    private final DoctorRepository doctorRepository;
    
    /**
     * Retrieve all doctors from the system
     * @return List of all doctors
     */
    public List<Doctor> getAllDoctors() {
        log.info("Fetching all doctors");
        return doctorRepository.findAll();
    }
    
    /**
     * Find a doctor by their unique ID
     * @param id Doctor ID
     * @return Optional containing doctor if found
     */
    public Optional<Doctor> getDoctorById(Long id) {
        log.info("Fetching doctor with id: {}", id);
        return doctorRepository.findById(id);
    }
    
    /**
     * Create a new doctor in the system
     * @param doctor Doctor entity to create
     * @return Saved doctor entity
     * @throws IllegalArgumentException if email already exists
     */
    @Transactional // Write operation requires transaction
    public Doctor createDoctor(Doctor doctor) {
        log.info("Creating new doctor with email: {}", doctor.getEmail());
        
        // Business validation: check for duplicate email
        if (doctorRepository.existsByEmail(doctor.getEmail())) {
            throw new IllegalArgumentException("Doctor with email " + doctor.getEmail() + " already exists");
        }
        
        return doctorRepository.save(doctor);
    }
    
    /**
     * Update an existing doctor
     * @param id Doctor ID to update
     * @param updatedDoctor Updated doctor data
     * @return Updated doctor entity
     * @throws RuntimeException if doctor not found
     */
    @Transactional
    public Doctor updateDoctor(Long id, Doctor updatedDoctor) {
        log.info("Updating doctor with id: {}", id);
        
        return doctorRepository.findById(id)
                .map(existingDoctor -> {
                    // Update only non-null fields
                    if (updatedDoctor.getFirstName() != null) {
                        existingDoctor.setFirstName(updatedDoctor.getFirstName());
                    }
                    if (updatedDoctor.getLastName() != null) {
                        existingDoctor.setLastName(updatedDoctor.getLastName());
                    }
                    if (updatedDoctor.getEmail() != null && 
                        !updatedDoctor.getEmail().equals(existingDoctor.getEmail())) {
                        // Check for email uniqueness
                        if (doctorRepository.existsByEmail(updatedDoctor.getEmail())) {
                            throw new IllegalArgumentException("Email already in use");
                        }
                        existingDoctor.setEmail(updatedDoctor.getEmail());
                    }
                    if (updatedDoctor.getPhone() != null) {
                        existingDoctor.setPhone(updatedDoctor.getPhone());
                    }
                    if (updatedDoctor.getSpecialization() != null) {
                        existingDoctor.setSpecialization(updatedDoctor.getSpecialization());
                    }
                    if (updatedDoctor.getLicenseNumber() != null) {
                        existingDoctor.setLicenseNumber(updatedDoctor.getLicenseNumber());
                    }
                    
                    return doctorRepository.save(existingDoctor);
                })
                .orElseThrow(() -> new RuntimeException("Doctor not found with id: " + id));
    }
    
    /**
     * Delete a doctor from the system
     * @param id Doctor ID to delete
     * @throws RuntimeException if doctor not found
     */
    @Transactional
    public void deleteDoctor(Long id) {
        log.info("Deleting doctor with id: {}", id);
        
        if (!doctorRepository.existsById(id)) {
            throw new RuntimeException("Doctor not found with id: " + id);
        }
        
        doctorRepository.deleteById(id);
    }
    
    /**
     * Search doctors by keyword (name or specialization)
     * @param keyword Search term
     * @return List of matching doctors
     */
    public List<Doctor> searchDoctors(String keyword) {
        log.info("Searching doctors with keyword: {}", keyword);
        return doctorRepository.searchDoctors(keyword);
    }
}
