-- V4: Add missing hod_proposals table

-- Create hod_proposals table
CREATE TABLE IF NOT EXISTS hod_proposals (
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
CREATE INDEX IF NOT EXISTS idx_hod_proposals_tenant_key ON hod_proposals(tenant_key);
CREATE INDEX IF NOT EXISTS idx_hod_proposals_faculty ON hod_proposals(faculty_user_id);
CREATE INDEX IF NOT EXISTS idx_hod_proposals_department ON hod_proposals(department_id);
CREATE INDEX IF NOT EXISTS idx_hod_proposals_status ON hod_proposals(status);

-- Add trigger for updated_at
CREATE TRIGGER update_hod_proposals_updated_at BEFORE UPDATE ON hod_proposals
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
