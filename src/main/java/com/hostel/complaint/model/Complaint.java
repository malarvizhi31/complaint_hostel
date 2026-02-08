package com.hostel.complaint.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;

@Document(collection = "complaints")
public class Complaint {

    @Id
    private String id;
    private String name;
    private String email;
    private String complaintText;
    private boolean solved;  // false = Under Review, true = Solved (toggle like on/off)
    private Instant createdAt;

    public Complaint() {
        this.solved = false;
        this.createdAt = Instant.now();
    }

    public Complaint(String name, String email, String complaintText) {
        this();
        this.name = name;
        this.email = email;
        this.complaintText = complaintText;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getComplaintText() { return complaintText; }
    public void setComplaintText(String complaintText) { this.complaintText = complaintText; }
    public boolean isSolved() { return solved; }
    public void setSolved(boolean solved) { this.solved = solved; }
    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
}
