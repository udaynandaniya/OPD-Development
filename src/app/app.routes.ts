// // import { Routes } from '@angular/router';
// // import { PatientsComponent } from './components/patients/patients.component';
// // import { AppointmentsComponent } from './components/appointments/appointments.component';
// // import { ConsultationComponent } from './components/consultation/consultation.component';

// // export const routes: Routes = [
// //   { path: '', redirectTo: '/patients', pathMatch: 'full' },
// //   { path: 'patients', component: PatientsComponent },
// //   { path: 'appointments', component: AppointmentsComponent },
// //   { path: 'consultation', component: ConsultationComponent }
// // ];


// import { Routes } from '@angular/router';
// import { PatientsComponent } from './components/patients/patients.component';
// import { AppointmentsComponent } from './components/appointments/appointments.component';

// export const routes: Routes = [
//   { path: '', redirectTo: '/patients', pathMatch: 'full' },
//   { path: 'patients', component: PatientsComponent },
//   { path: 'appointments', component: AppointmentsComponent }
// ];


import { Routes } from '@angular/router';
import { PatientsComponent } from './components/patients/patients.component';
import { AppointmentsComponent } from './components/appointments/appointments.component';
import { ConsultationComponent } from './components/consultation/consultation.component';

export const routes: Routes = [
  { path: '', redirectTo: '/patients', pathMatch: 'full' },
  { path: 'patients', component: PatientsComponent },
  { path: 'appointments', component: AppointmentsComponent },
  { path: 'consultation', component: ConsultationComponent }
];
