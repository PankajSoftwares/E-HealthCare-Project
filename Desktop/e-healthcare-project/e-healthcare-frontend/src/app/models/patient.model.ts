// src/app/models/patient.model.ts

/**
 * Patient interface matching backend entity
 */
export interface Patient {
  id?: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string; // ISO date string format
  gender: Gender;
  address?: string;
  emergencyContact?: string;
}

/**
 * Gender enum matching backend
 */
export enum Gender {
  MALE = 'MALE',
  FEMALE = 'FEMALE',
  OTHER = 'OTHER'
}

/**
 * DTO for creating/updating patients
 */
export interface CreatePatientRequest {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: Gender;
  address?: string;
  emergencyContact?: string;
}
