package com.collexus.backend.admissions;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.OffsetDateTime;

@Entity
@Table(name = "hod_proposals")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class HodProposal {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "tenant_key", nullable = false)
    @Builder.Default
    private String tenantKey = "demo";
    
    @Column(name = "faculty_user_id", nullable = false)
    private Long facultyUserId;
    
    @Column(name = "department_id", nullable = false)
    private Long departmentId;
    
    @Column(columnDefinition = "TEXT")
    private String reason;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    @Builder.Default
    private ProposalStatus status = ProposalStatus.PROPOSED;
    
    @Column(name = "proposed_by", nullable = false)
    private Long proposedBy;
    
    @Column(name = "reviewed_by")
    private Long reviewedBy;
    
    @Column(name = "review_notes")
    private String reviewNotes;
    
    @CreationTimestamp
    @Column(name = "proposed_at", nullable = false, updatable = false)
    private OffsetDateTime proposedAt;
    
    @UpdateTimestamp
    @Column(name = "reviewed_at")
    private OffsetDateTime reviewedAt;
    
    public enum ProposalStatus {
        PROPOSED, APPROVED, REJECTED
    }
}
