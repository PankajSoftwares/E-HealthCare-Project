// src/app/models/doctor.model.ts

/**
 * Doctor interface defining the structure of doctor data
 * Matches the backend Doctor entity for consistent data exchange
 */
export interface Doctor {
  id?: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  specialization: string;
  licenseNumber?: string;
}

/**
 * DTO for creating/updating doctors (without ID)
 */
export interface CreateDoctorRequest {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  specialization: string;
  licenseNumber?: string;
}
