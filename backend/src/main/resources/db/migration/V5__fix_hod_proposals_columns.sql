-- V5: Fix hod_proposals table columns

-- Drop existing table and recreate with correct column names
DROP TABLE IF EXISTS hod_proposals CASCADE;

-- Create hod_proposals table with correct column names
CREATE TABLE hod_proposals (
    id BIGSERIAL PRIMARY KEY,
    tenant_key VARCHAR(64) NOT NULL DEFAULT 'demo',
    faculty_user_id BIGINT NOT NULL REFERENCES users(id),
    department_id BIGINT NOT NULL REFERENCES departments(id),
    reason TEXT,
    status VARCHAR(20) NOT NULL DEFAULT 'PROPOSED' CHECK (status IN ('PROPOSED', 'APPROVED', 'REJECTED')),
    proposed_by BIGINT NOT NULL REFERENCES users(id),
    reviewed_by BIGINT REFERENCES users(id),
    review_notes TEXT,
    proposed_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    reviewed_at TIMESTAMPTZ
);

-- Create indexes for hod_proposals
CREATE INDEX idx_hod_proposals_tenant_key ON hod_proposals(tenant_key);
CREATE INDEX idx_hod_proposals_faculty ON hod_proposals(faculty_user_id);
CREATE INDEX idx_hod_proposals_department ON hod_proposals(department_id);
CREATE INDEX idx_hod_proposals_status ON hod_proposals(status);

