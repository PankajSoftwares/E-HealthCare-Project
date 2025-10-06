// src/main/java/com/healthcare/controller/DoctorController.java
package com.pankaj.e_healthcare_backend.controller;

import com.pankaj.e_healthcare_backend.entity.Doctor;
import com.pankaj.e_healthcare_backend.service.DoctorService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST Controller for Doctor operations
 * Provides HTTP endpoints for CRUD operations on Doctor entities
 * Follows RESTful conventions for URL structure and HTTP methods
 */
@RestController
@RequestMapping("/api/doctors") // Base URL for all doctor endpoints
@RequiredArgsConstructor
@Slf4j
@CrossOrigin(origins = "http://localhost:4200") // Allow Angular dev server
public class DoctorController {
    
    private final DoctorService doctorService;
    
    /**
     * GET /api/doctors - Retrieve all doctors
     * @return List of all doctors
     */
    @GetMapping
    public ResponseEntity<List<Doctor>> getAllDoctors() {
        log.info("GET /api/doctors - Fetching all doctors");
        List<Doctor> doctors = doctorService.getAllDoctors();
        return ResponseEntity.ok(doctors);
    }
    
    /**
     * GET /api/doctors/{id} - Retrieve doctor by ID
     * @param id Doctor ID
     * @return Doctor entity or 404 if not found
     */
    @GetMapping("/{id}")
    public ResponseEntity<Doctor> getDoctorById(@PathVariable Long id) {
        log.info("GET /api/doctors/{} - Fetching doctor by id", id);
        return doctorService.getDoctorById(id)
                .map(doctor -> ResponseEntity.ok(doctor))
                .orElse(ResponseEntity.notFound().build());
    }
    
    /**
     * POST /api/doctors - Create new doctor
     * @param doctor Doctor entity from request body
     * @return Created doctor with 201 status
     */
    @PostMapping
    public ResponseEntity<Doctor> createDoctor(@RequestBody Doctor doctor) {
        log.info("POST /api/doctors - Creating new doctor");
        try {
            Doctor createdDoctor = doctorService.createDoctor(doctor);
            return ResponseEntity.status(HttpStatus.CREATED).body(createdDoctor);
        } catch (IllegalArgumentException e) {
            log.error("Error creating doctor: {}", e.getMessage());
            return ResponseEntity.badRequest().build();
        }
    }
    
    /**
     * PUT /api/doctors/{id} - Update existing doctor
     * @param id Doctor ID to update
     * @param doctor Updated doctor data
     * @return Updated doctor or 404 if not found
     */
    @PutMapping("/{id}")
    public ResponseEntity<Doctor> updateDoctor(@PathVariable Long id, 
                                               @RequestBody Doctor doctor) {
        log.info("PUT /api/doctors/{} - Updating doctor", id);
        try {
            Doctor updatedDoctor = doctorService.updateDoctor(id, doctor);
            return ResponseEntity.ok(updatedDoctor);
        } catch (RuntimeException e) {
            log.error("Error updating doctor: {}", e.getMessage());
            return ResponseEntity.notFound().build();
        
        }    // } catch (IllegalArgumentException e) {
        //     log.error("Validation error updating doctor: {}", e.getMessage());
        //     return ResponseEntity.badRequest().build();
       // }
    }
    
    /**
     * DELETE /api/doctors/{id} - Delete doctor
     * @param id Doctor ID to delete
     * @return 204 No Content or 404 if not found
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDoctor(@PathVariable Long id) {
        log.info("DELETE /api/doctors/{} - Deleting doctor", id);
        try {
            doctorService.deleteDoctor(id);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            log.error("Error deleting doctor: {}", e.getMessage());
            return ResponseEntity.notFound().build();
        }
    }
    
    /**
     * GET /api/doctors/search?keyword={keyword} - Search doctors
     * @param keyword Search term
     * @return List of matching doctors
     */
    @GetMapping("/search")
    public ResponseEntity<List<Doctor>> searchDoctors(@RequestParam String keyword) {
        log.info("GET /api/doctors/search?keyword={} - Searching doctors", keyword);
        List<Doctor> doctors = doctorService.searchDoctors(keyword);
        return ResponseEntity.ok(doctors);
    }
}
