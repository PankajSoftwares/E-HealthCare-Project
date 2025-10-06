// src/app/components/patients/patient-list/patient-list.component.ts
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Patient, Gender } from '../../../models/patient.model';
import { PatientService } from '../../../services/patient.service';

/**
 * Component for displaying and managing the list of patients
 */
@Component({
  selector: 'app-patient-list',
  standalone:false,
  templateUrl: './patient-list.component.html',
  styleUrls: ['./patient-list.component.css']
})
export class PatientListComponent implements OnInit {
  patients: Patient[] = [];
  filteredPatients: Patient[] = [];
  isLoading = false;
  error: string | null = null;
  searchKeyword = '';

  // Expose Gender enum to template
  Gender = Gender;

  constructor(
    private patientService: PatientService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadPatients();
  }

  /**
   * Load all patients from the backend
   */
  loadPatients(): void {
    this.isLoading = true;
    this.error = null;

    this.patientService.getAllPatients().subscribe({
      next: (patients) => {
        this.patients = patients;
        this.filteredPatients = patients;
        this.isLoading = false;
      },
      error: (error) => {
        this.error = error.message;
        this.isLoading = false;
        console.error('Error loading patients:', error);
      }
    });
  }

  /**
   * Search patients by keyword
   */
  searchPatients(): void {
    if (!this.searchKeyword.trim()) {
      this.filteredPatients = this.patients;
      return;
    }

    this.isLoading = true;
    this.patientService.searchPatients(this.searchKeyword).subscribe({
      next: (patients) => {
        this.filteredPatients = patients;
        this.isLoading = false;
      },
      error: (error) => {
        this.error = error.message;
        this.isLoading = false;
      }
    });
  }

  /**
   * Navigate to patient form for editing
   */
  editPatient(patient: Patient): void {
    this.router.navigate(['/patients/edit', patient.id]);
  }

  /**
   * Delete a patient after confirmation
   */
  deletePatient(patient: Patient): void {
    if (confirm(`Are you sure you want to delete ${patient.firstName} ${patient.lastName}?`)) {
      this.patientService.deletePatient(patient.id!).subscribe({
        next: () => {
          this.loadPatients(); // Refresh the list
        },
        error: (error) => {
          this.error = error.message;
          console.error('Error deleting patient:', error);
        }
      });
    }
  }

  /**
   * Navigate to add new patient form
   */
  addPatient(): void {
    this.router.navigate(['/patients/add']);
  }

  /**
   * Clear search and show all patients
   */
  clearSearch(): void {
    this.searchKeyword = '';
    this.filteredPatients = this.patients;
  }

  /**
   * Calculate age from date of birth
   */
  calculateAge(dateOfBirth: string): number {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    
    return age;
  }

  /**
   * Format date for display
   */
  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  /**
   * Track by function for *ngFor optimization
   */
  trackByPatientId(index: number, patient: Patient): number {
    return patient.id || index;
  }
}
