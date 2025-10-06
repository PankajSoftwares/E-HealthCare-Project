// src/app/app-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DoctorListComponent } from './components/doctors/doctor-list/doctor-list.component';
import { DoctorFormComponent } from './components/doctors/doctor-form/doctor-form.component';
import { PatientListComponent } from './components/patients/patient-list/patient-list.component';
import { PatientFormComponent } from './components/patients/patient-form/patient-form.component';

/**
 * Application routing configuration
 * Defines navigation paths and their corresponding components
 */
const routes: Routes = [
  { path: '', redirectTo: '/doctors', pathMatch: 'full' },
  { path: 'doctors', component: DoctorListComponent },
  { path: 'doctors/add', component: DoctorFormComponent },
  { path: 'doctors/edit/:id', component: DoctorFormComponent },
  { path: 'patients', component: PatientListComponent },
  { path: 'patients/add', component: PatientFormComponent },
  { path: 'patients/edit/:id', component: PatientFormComponent },
  { path: '**', redirectTo: '/doctors' } // Wildcard route for 404 page
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
