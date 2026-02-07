import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-appointments',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './appointments.component.html',
  styleUrls: ['./appointments.component.css']
})
export class AppointmentsComponent implements OnInit {

  appointmentForm!: FormGroup;
  patients: any[] = [];
  appointments: any[] = [];

  constructor(private fb: FormBuilder, private api: ApiService) {}

  ngOnInit(): void {

    // form create
    this.appointmentForm = this.fb.group({
      patientId: ['', Validators.required],
      doctorName: ['', Validators.required],
      appointmentTime: ['', Validators.required]
    });

    // load patients dropdown
    this.api.getPatients().subscribe(data => {
      this.patients = data;
    });

    // load appointment table
    this.loadAppointments();
  }

  loadAppointments() {
    this.api.getAppointments().subscribe(data => {
      this.appointments = data;
    });
  }

  book() {

    if (this.appointmentForm.invalid) return;

    this.api.bookAppointment(this.appointmentForm.value).subscribe(() => {
      alert("Appointment Booked!");
      this.appointmentForm.reset();
      this.loadAppointments();
    });
  }
}
