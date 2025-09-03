package com.collexus.backend.profile;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "education_records")
@Data
public class EducationRecord {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "student_profile_id")
    private StudentProfile studentProfile;
    
    @Column(name = "qualification", nullable = false)
    private String qualification; // SSC, Inter, Diploma, etc.
    
    @Column(name = "board")
    private String board;
    
    @Column(name = "ht_no")
    private String htNo;
    
    @Column(name = "year_of_pass")
    private Integer yearOfPass;
    
    @Column(name = "institute")
    private String institute;
    
    @Column(name = "max_marks")
    private Integer maxMarks;
    
    @Column(name = "obtained_marks")
    private Integer obtainedMarks;
    
    @Column(name = "percentage")
    private Double percentage;
    
    @Column(name = "grade_points")
    private Double gradePoints;
    
    @Column(name = "document_url")
    private String documentUrl;
}

