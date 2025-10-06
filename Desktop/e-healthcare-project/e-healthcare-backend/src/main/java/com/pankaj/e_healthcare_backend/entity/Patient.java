// src/main/java/com/healthcare/entity/Patient.java
package com.pankaj.e_healthcare_backend.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;

/**
 * Patient entity representing healthcare consumers in the system
 * Includes essential medical information and demographics
 */
@Entity
@Table(name = "patients")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Patient {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false, length = 100)
    private String firstName;
    
    @Column(nullable = false, length = 100)
    private String lastName;
    
    @Column(nullable = false, unique = true, length = 100)
    private String email;
    
    @Column(nullable = false, length = 15)
    private String phone;
    
    @Column(nullable = false)
    private LocalDate dateOfBirth;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Gender gender;
    
    @Column(length = 200)
    private String address;
    
    @Column(length = 50)
    private String emergencyContact;
    
    // Custom constructor for essential fields
    public Patient(String firstName, String lastName, String email, 
                   String phone, LocalDate dateOfBirth, Gender gender) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.email = email;
        this.phone = phone;
        this.dateOfBirth = dateOfBirth;
        this.gender = gender;
    }
    
    /**
     * Enum for gender classification
     * Keeps data consistent and type-safe
     */
    public enum Gender {
        MALE, FEMALE, OTHER
    }
}
