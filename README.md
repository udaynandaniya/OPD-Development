# Healthcare App - Angular 17

Pure Angular 17 frontend application connecting to Spring Boot REST backend.

## Installation

```bash
npm install
ng serve
```

## Build

```bash
ng build
```

## Configuration

Backend API URL: `http://localhost:8080/api`

### Routes

- `/patients` - Patient Registration & List
- `/appointments` - Appointment Booking
- `/consultation` - Consultation Management

### API Endpoints

All endpoints are prefixed with `http://localhost:8080/api`

**Patients:**
- GET `/patients` - List all patients
- POST `/patients` - Add new patient
- GET `/patients/search?keyword=` - Search patients

**Doctors:**
- GET `/doctors` - List all doctors

**Appointments:**
- POST `/appointments` - Book appointment
- GET `/appointments/today` - Get today's appointments

**Consultations:**
- POST `/consultations/{appointmentId}` - Add consultation
- GET `/consultations/patient/{patientId}` - Get patient consultation history

## Technologies

- Angular 17
- TypeScript
- Reactive Forms
- Bootstrap 5 (CDN)
- HttpClient
- RxJS
