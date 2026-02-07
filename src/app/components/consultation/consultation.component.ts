// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
// import { FormsModule } from '@angular/forms';
// import { ApiService } from '../../services/api.service';

// @Component({
//   selector: 'app-consultation',
//   standalone: true,
//   imports: [CommonModule, ReactiveFormsModule, FormsModule],
//   templateUrl: './consultation.component.html',
//   styleUrls: ['./consultation.component.css']
// })
// export class ConsultationComponent implements OnInit {
//   consultationForm!: FormGroup;
//   todayAppointments: any[] = [];
//   patients: any[] = [];
//   consultationHistory: any[] = [];
//   successMessage: string = '';
//   selectedPatientId: number | null = null;

//   constructor(private fb: FormBuilder, private apiService: ApiService) {
//     this.consultationForm = this.fb.group({
//       appointmentId: ['', Validators.required],
//       height: ['', Validators.required],
//       weight: ['', Validators.required],
//       notes: ['', Validators.required]
//     });
//   }

//   ngOnInit(): void {
//     this.loadTodayAppointments();
//     this.loadPatients();
//   }

//   loadTodayAppointments(): void {
//     this.apiService.getTodayAppointments().subscribe(
//       (data) => {
//         this.todayAppointments = data.filter((apt: any) => apt.status === 'BOOKED');
//       },
//       (error) => {
//         console.error('Error loading today appointments', error);
//       }
//     );
//   }

//   loadPatients(): void {
//     this.apiService.getPatients().subscribe(
//       (data) => {
//         this.patients = data;
//       },
//       (error) => {
//         console.error('Error loading patients', error);
//       }
//     );
//   }

//   completeConsultation(): void {
//     if (this.consultationForm.valid) {
//       const appointmentId = this.consultationForm.get('appointmentId')?.value;
//       const consultationData = {
//         height: this.consultationForm.get('height')?.value,
//         weight: this.consultationForm.get('weight')?.value,
//         notes: this.consultationForm.get('notes')?.value
//       };

//       this.apiService.addConsultation(appointmentId, consultationData).subscribe(
//         (response) => {
//           this.successMessage = 'Consultation completed successfully!';
//           this.consultationForm.reset();
//           this.loadTodayAppointments();
//           setTimeout(() => this.successMessage = '', 3000);
//         },
//         (error) => {
//           console.error('Error completing consultation', error);
//         }
//       );
//     }
//   }

//   onPatientSelect(): void {
//     if (this.selectedPatientId) {
//       this.apiService.getPatientConsultations(this.selectedPatientId).subscribe(
//         (data) => {
//           this.consultationHistory = data;
//         },
//         (error) => {
//           console.error('Error loading consultation history', error);
//         }
//       );
//     }
//   }
// }


import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-consultation',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './consultation.component.html',
  styleUrls: ['./consultation.component.css']
})
export class ConsultationComponent implements OnInit {

  consultationForm!: FormGroup;
  appointments: any[] = [];
  selectedAppointmentId: number | null = null;
  consultations: any[] = [];

  constructor(private fb: FormBuilder, private api: ApiService) {
    this.consultationForm = this.fb.group({
      symptoms: ['', Validators.required],
      diagnosis: ['', Validators.required],
      prescription: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadAppointments();
  }

  loadAppointments() {
    this.api.getAppointments().subscribe(data => {
      this.appointments = data;
    });
  }

  selectAppointment(id: number) {
    this.selectedAppointmentId = id;
    this.loadConsultations();
  }

  loadConsultations() {
    if (!this.selectedAppointmentId) return;

    this.api.getConsultations(this.selectedAppointmentId).subscribe(data => {
      this.consultations = data;
    });
  }

  saveConsultation() {
    if (!this.selectedAppointmentId) return;

    this.api.addConsultation(this.selectedAppointmentId, this.consultationForm.value)
      .subscribe(() => {
        alert("Consultation Saved!");
        this.consultationForm.reset();
        this.loadConsultations();
      });
  }
}


