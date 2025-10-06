// src/main/java/com/healthcare/service/PatientService.java
package com.pankaj.e_healthcare_backend.service;

import com.pankaj.e_healthcare_backend.entity.Patient;
import com.pankaj.e_healthcare_backend.repository.PatientRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

/**
 * Service class for Patient business operations
 * Handles all patient-related business logic and validations
 */
@Service
@RequiredArgsConstructor
@Slf4j
@Transactional(readOnly = true)
public class PatientService {
    
    private final PatientRepository patientRepository;
    
    public List<Patient> getAllPatients() {
        log.info("Fetching all patients");
        return patientRepository.findAll();
    }
    
    public Optional<Patient> getPatientById(Long id) {
        log.info("Fetching patient with id: {}", id);
        return patientRepository.findById(id);
    }
    
    @Transactional
    public Patient createPatient(Patient patient) {
        log.info("Creating new patient with email: {}", patient.getEmail());
        
        if (patientRepository.existsByEmail(patient.getEmail())) {
            throw new IllegalArgumentException("Patient with email " + patient.getEmail() + " already exists");
        }
        
        return patientRepository.save(patient);
    }
    
    @Transactional
    public Patient updatePatient(Long id, Patient updatedPatient) {
        log.info("Updating patient with id: {}", id);
        
        return patientRepository.findById(id)
                .map(existingPatient -> {
                    if (updatedPatient.getFirstName() != null) {
                        existingPatient.setFirstName(updatedPatient.getFirstName());
                    }
                    if (updatedPatient.getLastName() != null) {
                        existingPatient.setLastName(updatedPatient.getLastName());
                    }
                    if (updatedPatient.getEmail() != null && 
                        !updatedPatient.getEmail().equals(existingPatient.getEmail())) {
                        if (patientRepository.existsByEmail(updatedPatient.getEmail())) {
                            throw new IllegalArgumentException("Email already in use");
                        }
                        existingPatient.setEmail(updatedPatient.getEmail());
                    }
                    if (updatedPatient.getPhone() != null) {
                        existingPatient.setPhone(updatedPatient.getPhone());
                    }
                    if (updatedPatient.getDateOfBirth() != null) {
                        existingPatient.setDateOfBirth(updatedPatient.getDateOfBirth());
                    }
                    if (updatedPatient.getGender() != null) {
                        existingPatient.setGender(updatedPatient.getGender());
                    }
                    if (updatedPatient.getAddress() != null) {
                        existingPatient.setAddress(updatedPatient.getAddress());
                    }
                    if (updatedPatient.getEmergencyContact() != null) {
                        existingPatient.setEmergencyContact(updatedPatient.getEmergencyContact());
                    }
                    
                    return patientRepository.save(existingPatient);
                })
                .orElseThrow(() -> new RuntimeException("Patient not found with id: " + id));
    }
    
    @Transactional
    public void deletePatient(Long id) {
        log.info("Deleting patient with id: {}", id);
        
        if (!patientRepository.existsById(id)) {
            throw new RuntimeException("Patient not found with id: " + id);
        }
        
        patientRepository.deleteById(id);
    }
    
    public List<Patient> searchPatients(String keyword) {
        log.info("Searching patients with keyword: {}", keyword);
        return patientRepository.searchPatients(keyword);
    }
}
