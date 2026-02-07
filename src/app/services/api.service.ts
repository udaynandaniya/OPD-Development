import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private baseUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  // -------- PATIENT --------
  getPatients(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/patients`);
  }

  addPatient(patient: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/patients`, patient);
  }

  // -------- APPOINTMENT --------
  bookAppointment(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/appointments`, data);
  }

  getAppointments(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/appointments`);
  }

  // -------- CONSULTATION --------
  addConsultation(appointmentId: number, data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/consultations/${appointmentId}`, data);
  }

  getConsultations(appointmentId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/consultations/${appointmentId}`);
  }
}
