// src/app/services/doctor.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, retry } from 'rxjs/operators';
import { Doctor, CreateDoctorRequest } from '../models/doctor.model';
import { environment } from '../../environments/environment';

/**
 * Service for handling doctor-related HTTP operations
 * Provides methods for CRUD operations and search functionality
 */
@Injectable({
  providedIn: 'root'
})
export class DoctorService {
  private readonly apiUrl = `${environment.apiBaseUrl}/doctors`;

  constructor(private http: HttpClient) {}

  /**
   * Retrieve all doctors from the backend
   * @returns Observable<Doctor[]>
   */
  getAllDoctors(): Observable<Doctor[]> {
    return this.http.get<Doctor[]>(this.apiUrl)
      .pipe(
        retry(2), // Retry failed requests up to 2 times
        catchError(this.handleError)
      );
  }

  /**
   * Get a specific doctor by ID
   * @param id Doctor ID
   * @returns Observable<Doctor>
   */
  getDoctorById(id: number): Observable<Doctor> {
    return this.http.get<Doctor>(`${this.apiUrl}/${id}`)
      .pipe(
        retry(2),
        catchError(this.handleError)
      );
  }

  /**
   * Create a new doctor
   * @param doctor Doctor data
   * @returns Observable<Doctor>
   */
  createDoctor(doctor: CreateDoctorRequest): Observable<Doctor> {
    return this.http.post<Doctor>(this.apiUrl, doctor)
      .pipe(
        catchError(this.handleError)
      );
  }

  /**
   * Update an existing doctor
   * @param id Doctor ID
   * @param doctor Updated doctor data
   * @returns Observable<Doctor>
   */
  updateDoctor(id: number, doctor: Partial<Doctor>): Observable<Doctor> {
    return this.http.put<Doctor>(`${this.apiUrl}/${id}`, doctor)
      .pipe(
        catchError(this.handleError)
      );
  }

  /**
   * Delete a doctor
   * @param id Doctor ID
   * @returns Observable<void>
   */
  deleteDoctor(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`)
      .pipe(
        catchError(this.handleError)
      );
  }

  /**
   * Search doctors by keyword
   * @param keyword Search term
   * @returns Observable<Doctor[]>
   */
  searchDoctors(keyword: string): Observable<Doctor[]> {
    return this.http.get<Doctor[]>(`${this.apiUrl}/search`, {
      params: { keyword }
    }).pipe(
      retry(2),
      catchError(this.handleError)
    );
  }

  /**
   * Handle HTTP errors
   * @param error HttpErrorResponse
   * @returns Observable<never>
   */
  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'An unknown error occurred!';
    
    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Backend error
      switch (error.status) {
        case 400:
          errorMessage = 'Bad request. Please check your input.';
          break;
        case 404:
          errorMessage = 'Doctor not found.';
          break;
        case 500:
          errorMessage = 'Internal server error. Please try again later.';
          break;
        default:
          errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
      }
    }
    
    console.error('DoctorService Error:', errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}
