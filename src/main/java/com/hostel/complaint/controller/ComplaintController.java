package com.hostel.complaint.controller;

import com.hostel.complaint.model.Complaint;
import com.hostel.complaint.repository.ComplaintRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/complaints")
@CrossOrigin(origins = "*")
public class ComplaintController {

    private final ComplaintRepository complaintRepository;

    public ComplaintController(ComplaintRepository complaintRepository) {
        this.complaintRepository = complaintRepository;
    }

    @PostMapping
    public ResponseEntity<Complaint> submitComplaint(@RequestBody ComplaintRequest request) {
        Complaint complaint = new Complaint(request.getName(), request.getEmail(), request.getComplaintText());
        complaint = complaintRepository.save(complaint);
        return ResponseEntity.ok(complaint);
    }

    @GetMapping
    public ResponseEntity<List<Complaint>> getAllComplaints() {
        List<Complaint> list = complaintRepository.findAllByOrderByCreatedAtDesc();
        return ResponseEntity.ok(list);
    }

    @GetMapping("/by-email")
    public ResponseEntity<List<Complaint>> getComplaintsByEmail(@RequestParam String email) {
        if (email == null || email.isBlank()) {
            return ResponseEntity.badRequest().build();
        }
        List<Complaint> list = complaintRepository.findByEmailOrderByCreatedAtDesc(email.trim());
        return ResponseEntity.ok(list);
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<Complaint> toggleSolved(@PathVariable String id) {
        return complaintRepository.findById(id)
                .map(c -> {
                    c.setSolved(!c.isSolved());
                    return ResponseEntity.ok(complaintRepository.save(c));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    public static class ComplaintRequest {
        private String name;
        private String email;
        private String complaintText;

        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getComplaintText() { return complaintText; }
        public void setComplaintText(String complaintText) { this.complaintText = complaintText; }
    }
}
