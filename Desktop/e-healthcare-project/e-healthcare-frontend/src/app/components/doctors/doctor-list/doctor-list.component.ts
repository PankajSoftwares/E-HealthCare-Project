// src/app/components/doctors/doctor-list/doctor-list.component.ts
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Doctor } from '../../../models/doctor.model';
import { DoctorService } from '../../../services/doctor.service';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

/**
 * Component for displaying and managing the list of doctors
 * Provides functionality for viewing, searching, editing, and deleting doctors
 */
@Component({
  selector: 'app-doctor-list',
  standalone:false,
  templateUrl: './doctor-list.component.html',
  styleUrls: ['./doctor-list.component.css'],
  //imports:[FormsModule],

})
export class DoctorListComponent implements OnInit {
  doctors: Doctor[] = [];
  filteredDoctors: Doctor[] = [];
  isLoading = false;
  error: string | null = null;
  searchKeyword = '';

  // TrackBy function must be here (TS file)
  trackByDoctorId(index: number, doctor: any): number {
    return doctor.id;
  }

  constructor(
    private doctorService: DoctorService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadDoctors();
  }

  /**
   * Load all doctors from the backend
   */
  loadDoctors(): void {
    this.isLoading = true;
    this.error = null;

    this.doctorService.getAllDoctors().subscribe({
      next: (doctors) => {
        this.doctors = doctors;
        this.filteredDoctors = doctors;
        this.isLoading = false;
      },
      error: (error) => {
        this.error = error.message;
        this.isLoading = false;
        console.error('Error loading doctors:', error);
      }
    });
  }

  /**
   * Search doctors by keyword
   */
  searchDoctors(): void {
    if (!this.searchKeyword.trim()) {
      this.filteredDoctors = this.doctors;
      return;
    }

    this.isLoading = true;
    this.doctorService.searchDoctors(this.searchKeyword).subscribe({
      next: (doctors) => {
        this.filteredDoctors = doctors;
        this.isLoading = false;
      },
      error: (error) => {
        this.error = error.message;
        this.isLoading = false;
      }
    });
  }

  /**
   * Navigate to doctor form for editing
   * @param doctor Doctor to edit
   */
  editDoctor(doctor: Doctor): void {
    this.router.navigate(['/doctors/edit', doctor.id]);
  }

  /**
   * Delete a doctor after confirmation
   * @param doctor Doctor to delete
   */
  deleteDoctor(doctor: Doctor): void {
    if (confirm(`Are you sure you want to delete Dr. ${doctor.firstName} ${doctor.lastName}?`)) {
      this.doctorService.deleteDoctor(doctor.id!).subscribe({
        next: () => {
          this.loadDoctors(); // Refresh the list
        },
        error: (error) => {
          this.error = error.message;
          console.error('Error deleting doctor:', error);
        }
      });
    }
  }

  /**
   * Navigate to add new doctor form
   */
  addDoctor(): void {
    this.router.navigate(['/doctors/add']);
  }

  /**
   * Clear search and show all doctors
   */
  clearSearch(): void {
    this.searchKeyword = '';
    this.filteredDoctors = this.doctors;
  }
}
