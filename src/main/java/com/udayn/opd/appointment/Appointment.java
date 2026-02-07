package com.udayn.opd.appointment;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
public class Appointment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long patientId;
    private String doctorName;
    private LocalDateTime appointmentTime;

    public Appointment() {}

    public Long getId() { return id; }
    public Long getPatientId() { return patientId; }
    public String getDoctorName() { return doctorName; }
    public LocalDateTime getAppointmentTime() { return appointmentTime; }

    public void setId(Long id) { this.id = id; }
    public void setPatientId(Long patientId) { this.patientId = patientId; }
    public void setDoctorName(String doctorName) { this.doctorName = doctorName; }
    public void setAppointmentTime(LocalDateTime appointmentTime) { this.appointmentTime = appointmentTime; }
}
