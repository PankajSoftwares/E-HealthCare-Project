// src/app/components/doctors/doctor-form/doctor-form.component.ts
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { DoctorService } from '../../../services/doctor.service';
import { Doctor } from '../../../models/doctor.model';

/**
 * Component for adding and editing doctors
 * Handles form validation and submission
 */

@Component({
  selector: 'app-doctor-form',
  standalone:false,
  templateUrl: './doctor-form.component.html',
  styleUrls: ['./doctor-form.component.css']
})

export class DoctorFormComponent implements OnInit {
  doctorForm: FormGroup;
  isEditMode = false;
  doctorId: number | null = null;
  isSubmitting = false;
  error: string | null = null;
  
  // Common specializations for dropdown
  specializations = [
    'Cardiology',
    'Dermatology', 
    'Emergency Medicine',
    'Family Medicine',
    'Internal Medicine',
    'Neurology',
    'Oncology',
    'Orthopedics',
    'Pediatrics',
    'Psychiatry',
    'Radiology',
    'Surgery'
  ];

  constructor(
    private fb: FormBuilder,
    private doctorService: DoctorService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.doctorForm = this.createForm();
  }

  ngOnInit(): void {
    // Check if we're in edit mode
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.doctorId = +params['id'];
        this.loadDoctor();
      }
    });
  }

  /**
   * Create reactive form with validation
   */
  private createForm(): FormGroup {
    return this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      lastName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[\+]?[1-9][\d]{0,15}$/)]],
      specialization: ['', [Validators.required]],
      licenseNumber: ['', [Validators.minLength(3), Validators.maxLength(20)]]
    });
  }

  /**
   * Load doctor data for editing
   */
  private loadDoctor(): void {
    if (this.doctorId) {
      this.doctorService.getDoctorById(this.doctorId).subscribe({
        next: (doctor) => {
          this.doctorForm.patchValue({
            firstName: doctor.firstName,
            lastName: doctor.lastName,
            email: doctor.email,
            phone: doctor.phone,
            specialization: doctor.specialization,
            licenseNumber: doctor.licenseNumber || ''
          });
        },
        error: (error) => {
          this.error = error.message;
          console.error('Error loading doctor:', error);
        }
      });
    }
  }

  /**
   * Handle form submission
   */
  onSubmit(): void {
    if (this.doctorForm.valid) {
      this.isSubmitting = true;
      this.error = null;

      const doctorData = this.doctorForm.value;

      if (this.isEditMode && this.doctorId) {
        // Update existing doctor
        this.doctorService.updateDoctor(this.doctorId, doctorData).subscribe({
          next: () => {
            this.router.navigate(['/doctors']);
          },
          error: (error) => {
            this.error = error.message;
            this.isSubmitting = false;
          }
        });
      } else {
        // Create new doctor
        this.doctorService.createDoctor(doctorData).subscribe({
          next: () => {
            this.router.navigate(['/doctors']);
          },
          error: (error) => {
            this.error = error.message;
            this.isSubmitting = false;
          }
        });
      }
    } else {
      // Mark all fields as touched to show validation errors
      this.markFormGroupTouched();
    }
  }

  /**
   * Mark all form fields as touched to trigger validation display
   */
  private markFormGroupTouched(): void {
    Object.keys(this.doctorForm.controls).forEach(key => {
      const control = this.doctorForm.get(key);
      control?.markAsTouched();
    });
  }

  /**
   * Check if a form field has errors and is touched
   */
  isFieldInvalid(fieldName: string): boolean {
    const field = this.doctorForm.get(fieldName);
    return !!(field && field.invalid && field.touched);
  }

  /**
   * Get validation error message for a field
   */
  getFieldError(fieldName: string): string {
    const field = this.doctorForm.get(fieldName);
    
    if (field?.errors && field.touched) {
      if (field.errors['required']) {
        return `${fieldName} is required`;
      }
      if (field.errors['email']) {
        return 'Please enter a valid email address';
      }
      if (field.errors['minlength']) {
        return `${fieldName} must be at least ${field.errors['minlength'].requiredLength} characters`;
      }
      if (field.errors['maxlength']) {
        return `${fieldName} must be no more than ${field.errors['maxlength'].requiredLength} characters`;
      }
      if (field.errors['pattern']) {
        return 'Please enter a valid phone number';
      }
    }
    
    return '';
  }

  /**
   * Cancel form and navigate back
   */
  onCancel(): void {
    this.router.navigate(['/doctors']);
  }

  /**
   * Reset form to initial state
   */
  onReset(): void {
    this.doctorForm.reset();
    this.error = null;
  }
}
