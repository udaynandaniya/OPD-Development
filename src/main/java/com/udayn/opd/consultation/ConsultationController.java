package com.udayn.opd.consultation;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/consultations")
@CrossOrigin(origins = "http://localhost:4200")
public class ConsultationController {

    private final ConsultationRepository repo;

    public ConsultationController(ConsultationRepository repo) {
        this.repo = repo;
    }

    @PostMapping("/{appointmentId}")
    public Consultation addConsultation(
            @PathVariable Long appointmentId,
            @RequestBody Consultation consultation) {

        consultation.setAppointmentId(appointmentId);
        return repo.save(consultation);
    }

    @GetMapping("/{appointmentId}")
    public List<Consultation> getConsultations(@PathVariable Long appointmentId) {
        return repo.findByAppointmentId(appointmentId);
    }
}
