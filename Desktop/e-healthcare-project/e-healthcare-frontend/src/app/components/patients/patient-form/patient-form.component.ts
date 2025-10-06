// src/app/components/patients/patient-form/patient-form.component.ts
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PatientService } from '../../../services/patient.service';
import { Patient, Gender } from '../../../models/patient.model';

/**
 * Component for adding and editing patients
 */
@Component({
  selector: 'app-patient-form',
  standalone:false,
  templateUrl: './patient-form.component.html',
  styleUrls: ['./patient-form.component.css']
})
export class PatientFormComponent implements OnInit {
  patientForm: FormGroup;
  isEditMode = false;
  patientId: number | null = null;
  isSubmitting = false;
  error: string | null = null;
  
  // Gender options for dropdown
  genderOptions = Object.values(Gender);

  constructor(
    private fb: FormBuilder,
    private patientService: PatientService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.patientForm = this.createForm();
  }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.patientId = +params['id'];
        this.loadPatient();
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
      dateOfBirth: ['', [Validators.required, this.dateValidator]],
      gender: ['', [Validators.required]],
      address: ['', [Validators.maxLength(200)]],
      emergencyContact: ['', [Validators.maxLength(100)]]
    });
  }

  /**
   * Custom validator for date of birth
   */
  private dateValidator(control: any) {
    if (!control.value) return null;
    
    const selectedDate = new Date(control.value);
    const today = new Date();
    const minDate = new Date();
    minDate.setFullYear(today.getFullYear() - 120); // Max age 120 years
    
    if (selectedDate > today) {
      return { futureDate: true };
    }
    
    if (selectedDate < minDate) {
      return { tooOld: true };
    }
    
    return null;
  }

  /**
   * Load patient data for editing
   */
  private loadPatient(): void {
    if (this.patientId) {
      this.patientService.getPatientById(this.patientId).subscribe({
        next: (patient) => {
          this.patientForm.patchValue({
            firstName: patient.firstName,
            lastName: patient.lastName,
            email: patient.email,
            phone: patient.phone,
            dateOfBirth: patient.dateOfBirth,
            gender: patient.gender,
            address: patient.address || '',
            emergencyContact: patient.emergencyContact || ''
          });
        },
        error: (error) => {
          this.error = error.message;
          console.error('Error loading patient:', error);
        }
      });
    }
  }

  /**
   * Handle form submission
   */
  onSubmit(): void {
    if (this.patientForm.valid) {
      this.isSubmitting = true;
      this.error = null;

      const patientData = this.patientForm.value;

      if (this.isEditMode && this.patientId) {
        this.patientService.updatePatient(this.patientId, patientData).subscribe({
          next: () => {
            this.router.navigate(['/patients']);
          },
          error: (error) => {
            this.error = error.message;
            this.isSubmitting = false;
          }
        });
      } else {
        this.patientService.createPatient(patientData).subscribe({
          next: () => {
            this.router.navigate(['/patients']);
          },
          error: (error) => {
            this.error = error.message;
            this.isSubmitting = false;
          }
        });
      }
    } else {
      this.markFormGroupTouched();
    }
  }

  /**
   * Mark all form fields as touched to trigger validation display
   */
  private markFormGroupTouched(): void {
    Object.keys(this.patientForm.controls).forEach(key => {
      const control = this.patientForm.get(key);
      control?.markAsTouched();
    });
  }

  /**
   * Check if a form field has errors and is touched
   */
  isFieldInvalid(fieldName: string): boolean {
    const field = this.patientForm.get(fieldName);
    return !!(field && field.invalid && field.touched);
  }

  /**
   * Get validation error message for a field
   */
  getFieldError(fieldName: string): string {
    const field = this.patientForm.get(fieldName);
    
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
      if (field.errors['futureDate']) {
        return 'Date of birth cannot be in the future';
      }
      if (field.errors['tooOld']) {
        return 'Date of birth is too far in the past';
      }
    }
    
    return '';
  }

  /**
   * Calculate and display age based on date of birth
   */
  calculateAge(): number | null {
    const dob = this.patientForm.get('dateOfBirth')?.value;
    if (!dob) return null;
    
    const today = new Date();
    const birthDate = new Date(dob);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    
    return age >= 0 ? age : null;
  }

  onCancel(): void {
    this.router.navigate(['/patients']);
  }

  onReset(): void {
    this.patientForm.reset();
    this.error = null;
  }
}
