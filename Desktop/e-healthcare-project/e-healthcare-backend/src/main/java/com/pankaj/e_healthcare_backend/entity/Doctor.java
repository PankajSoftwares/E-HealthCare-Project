// src/main/java/com/healthcare/entity/Doctor.java
package com.pankaj.e_healthcare_backend.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Doctor entity representing healthcare providers in the system
 * Uses JPA for database mapping and Lombok for boilerplate reduction
 */
@Entity
@Table(name = "doctors")
@Data // Lombok: generates getters, setters, toString, equals, hashCode
@NoArgsConstructor // Lombok: generates no-args constructor
@AllArgsConstructor // Lombok: generates all-args constructor
public class Doctor {
    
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
    
    @Column(nullable = false, length = 100)
    private String specialization;
    
    @Column(length = 20)
    private String licenseNumber;
    
    // Custom constructor for essential fields
    public Doctor(String firstName, String lastName, String email, 
                  String phone, String specialization) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.email = email;
        this.phone = phone;
        this.specialization = specialization;
    }
}
