package com.hostel.complaint.repository;

import com.hostel.complaint.model.Complaint;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ComplaintRepository extends MongoRepository<Complaint, String> {

    List<Complaint> findAllByOrderByCreatedAtDesc();

    List<Complaint> findByEmailOrderByCreatedAtDesc(String email);
}
