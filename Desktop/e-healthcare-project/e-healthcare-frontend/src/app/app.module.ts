// src/app/app.module.ts
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

// Components
import { DoctorListComponent } from './components/doctors/doctor-list/doctor-list.component';
import { DoctorFormComponent } from './components/doctors/doctor-form/doctor-form.component';
import { PatientListComponent } from './components/patients/patient-list/patient-list.component';
import { PatientFormComponent } from './components/patients/patient-form/patient-form.component';
import { NavbarComponent } from './components/shared/navbar/navbar.component';

/**
 * Root module of the E-Healthcare Angular application
 * Configures all necessary imports, declarations, and providers
 */
@NgModule({
  declarations: [
    AppComponent,
    DoctorListComponent,
    DoctorFormComponent,
    PatientListComponent,
    PatientFormComponent,
    NavbarComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule, // For HTTP requests to backend
    FormsModule, // For template-driven forms
    ReactiveFormsModule, // For reactive forms
    BrowserAnimationsModule // For Angular Material animations
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
