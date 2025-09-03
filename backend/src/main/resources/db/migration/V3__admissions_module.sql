-- V3: Admissions Module - Add new tables and update existing ones

-- Update users table to support multiple roles and new fields
ALTER TABLE users ADD COLUMN IF NOT EXISTS phone VARCHAR(20) NOT NULL DEFAULT '';
ALTER TABLE users ADD COLUMN IF NOT EXISTS status VARCHAR(20) NOT NULL DEFAULT 'INVITED' CHECK (status IN ('ACTIVE', 'INVITED', 'INACTIVE'));
ALTER TABLE users ADD COLUMN IF NOT EXISTS department_id BIGINT;
ALTER TABLE users ADD COLUMN IF NOT EXISTS created_by BIGINT;

-- Create user_roles table for many-to-many relationship
CREATE TABLE IF NOT EXISTS user_roles (
    user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    role VARCHAR(32) NOT NULL CHECK (role IN ('STUDENT', 'TEACHER', 'ADMIN', 'RECRUITER', 'ADMISSIONS_OFFICER')),
    PRIMARY KEY (user_id, role)
);

-- Migrate existing single role to user_roles table
INSERT INTO user_roles (user_id, role)
SELECT id, role FROM users
ON CONFLICT DO NOTHING;

-- Drop the old role column
ALTER TABLE users DROP COLUMN IF EXISTS role;

-- Create departments table
CREATE TABLE IF NOT EXISTS departments (
    id BIGSERIAL PRIMARY KEY,
    tenant_key VARCHAR(64) NOT NULL DEFAULT 'demo',
    code VARCHAR(20) NOT NULL UNIQUE,
    name VARCHAR(100) NOT NULL,
    hod_user_id BIGINT REFERENCES users(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Create audit_logs table
CREATE TABLE IF NOT EXISTS audit_logs (
    id BIGSERIAL PRIMARY KEY,
    tenant_key VARCHAR(64) NOT NULL DEFAULT 'demo',
    actor_user_id BIGINT NOT NULL REFERENCES users(id),
    action VARCHAR(100) NOT NULL,
    entity_type VARCHAR(50) NOT NULL,
    entity_id BIGINT,
    payload_json TEXT,
    ip_address VARCHAR(45),
    user_agent TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Update student_profiles table with new fields
ALTER TABLE student_profiles ADD COLUMN IF NOT EXISTS admission_number VARCHAR(50);
ALTER TABLE student_profiles ADD COLUMN IF NOT EXISTS slug VARCHAR(100) NOT NULL DEFAULT '';
ALTER TABLE student_profiles ADD COLUMN IF NOT EXISTS branch VARCHAR(100) NOT NULL DEFAULT '';
ALTER TABLE student_profiles ADD COLUMN IF NOT EXISTS program VARCHAR(50) NOT NULL DEFAULT '';
ALTER TABLE student_profiles ADD COLUMN IF NOT EXISTS batch_year INTEGER NOT NULL DEFAULT 2024;
ALTER TABLE student_profiles ADD COLUMN IF NOT EXISTS semester INTEGER NOT NULL DEFAULT 1;
ALTER TABLE student_profiles ADD COLUMN IF NOT EXISTS date_of_birth DATE;
ALTER TABLE student_profiles ADD COLUMN IF NOT EXISTS gender VARCHAR(20);
ALTER TABLE student_profiles ADD COLUMN IF NOT EXISTS caste VARCHAR(50);
ALTER TABLE student_profiles ADD COLUMN IF NOT EXISTS category VARCHAR(50);
ALTER TABLE student_profiles ADD COLUMN IF NOT EXISTS seat_type VARCHAR(50);
ALTER TABLE student_profiles ADD COLUMN IF NOT EXISTS entrance_type VARCHAR(50);
ALTER TABLE student_profiles ADD COLUMN IF NOT EXISTS rank INTEGER;
ALTER TABLE student_profiles ADD COLUMN IF NOT EXISTS joining_date DATE;
ALTER TABLE student_profiles ADD COLUMN IF NOT EXISTS blood_group VARCHAR(10);
ALTER TABLE student_profiles ADD COLUMN IF NOT EXISTS nationality VARCHAR(50);
ALTER TABLE student_profiles ADD COLUMN IF NOT EXISTS religion VARCHAR(50);
ALTER TABLE student_profiles ADD COLUMN IF NOT EXISTS address_line1 TEXT;
ALTER TABLE student_profiles ADD COLUMN IF NOT EXISTS address_line2 TEXT;
ALTER TABLE student_profiles ADD COLUMN IF NOT EXISTS city VARCHAR(100);
ALTER TABLE student_profiles ADD COLUMN IF NOT EXISTS state VARCHAR(100);
ALTER TABLE student_profiles ADD COLUMN IF NOT EXISTS pincode VARCHAR(10);
ALTER TABLE student_profiles ADD COLUMN IF NOT EXISTS parent_name VARCHAR(150);
ALTER TABLE student_profiles ADD COLUMN IF NOT EXISTS parent_phone VARCHAR(20);
ALTER TABLE student_profiles ADD COLUMN IF NOT EXISTS parent_email VARCHAR(255);
ALTER TABLE student_profiles ADD COLUMN IF NOT EXISTS parent_occupation VARCHAR(100);
ALTER TABLE student_profiles ADD COLUMN IF NOT EXISTS annual_income DECIMAL(12,2);
ALTER TABLE student_profiles ADD COLUMN IF NOT EXISTS emergency_contact_name VARCHAR(150);
ALTER TABLE student_profiles ADD COLUMN IF NOT EXISTS emergency_contact_phone VARCHAR(20);
ALTER TABLE student_profiles ADD COLUMN IF NOT EXISTS hostel_needed BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE student_profiles ADD COLUMN IF NOT EXISTS hostel_assigned BOOLEAN;
ALTER TABLE student_profiles ADD COLUMN IF NOT EXISTS photo_url TEXT;
ALTER TABLE student_profiles ADD COLUMN IF NOT EXISTS is_public_profile BOOLEAN NOT NULL DEFAULT false;

-- Create student_documents table
CREATE TABLE IF NOT EXISTS student_documents (
    user_id BIGINT NOT NULL REFERENCES student_profiles(user_id) ON DELETE CASCADE,
    document_url TEXT NOT NULL
);

-- Update teacher_profiles table with new fields
ALTER TABLE teacher_profiles ADD COLUMN IF NOT EXISTS employee_code VARCHAR(50) UNIQUE;
ALTER TABLE teacher_profiles ADD COLUMN IF NOT EXISTS slug VARCHAR(100) NOT NULL DEFAULT '';
ALTER TABLE teacher_profiles ADD COLUMN IF NOT EXISTS department_id BIGINT NOT NULL DEFAULT 1;
ALTER TABLE teacher_profiles ADD COLUMN IF NOT EXISTS highest_qualification VARCHAR(100) NOT NULL DEFAULT '';
ALTER TABLE teacher_profiles ADD COLUMN IF NOT EXISTS experience_years INTEGER NOT NULL DEFAULT 0;
ALTER TABLE teacher_profiles ADD COLUMN IF NOT EXISTS joining_date DATE;
ALTER TABLE teacher_profiles ADD COLUMN IF NOT EXISTS publications_count INTEGER DEFAULT 0;
ALTER TABLE teacher_profiles ADD COLUMN IF NOT EXISTS photo_url TEXT;
ALTER TABLE teacher_profiles ADD COLUMN IF NOT EXISTS is_hod_proposed BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE teacher_profiles ADD COLUMN IF NOT EXISTS is_public_profile BOOLEAN NOT NULL DEFAULT false;

-- Create teacher_specializations table
CREATE TABLE IF NOT EXISTS teacher_specializations (
    user_id BIGINT NOT NULL REFERENCES teacher_profiles(user_id) ON DELETE CASCADE,
    specialization VARCHAR(100) NOT NULL
);

-- Create teacher_research_interests table
CREATE TABLE IF NOT EXISTS teacher_research_interests (
    user_id BIGINT NOT NULL REFERENCES teacher_profiles(user_id) ON DELETE CASCADE,
    research_interest VARCHAR(100) NOT NULL
);

-- Create teacher_documents table
CREATE TABLE IF NOT EXISTS teacher_documents (
    user_id BIGINT NOT NULL REFERENCES teacher_profiles(user_id) ON DELETE CASCADE,
    document_url TEXT NOT NULL
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_user_roles_user_id ON user_roles(user_id);
CREATE INDEX IF NOT EXISTS idx_user_roles_role ON user_roles(role);
CREATE INDEX IF NOT EXISTS idx_departments_tenant_key ON departments(tenant_key);
CREATE INDEX IF NOT EXISTS idx_departments_code ON departments(code);
CREATE INDEX IF NOT EXISTS idx_audit_logs_tenant_key ON audit_logs(tenant_key);
CREATE INDEX IF NOT EXISTS idx_audit_logs_entity ON audit_logs(entity_type, entity_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_actor ON audit_logs(actor_user_id);
CREATE INDEX IF NOT EXISTS idx_student_profiles_roll_number ON student_profiles(roll_number);
CREATE INDEX IF NOT EXISTS idx_student_profiles_slug ON student_profiles(slug);
CREATE INDEX IF NOT EXISTS idx_teacher_profiles_employee_code ON teacher_profiles(employee_code);
CREATE INDEX IF NOT EXISTS idx_teacher_profiles_slug ON teacher_profiles(slug);

-- Add triggers for updated_at
CREATE TRIGGER update_departments_updated_at BEFORE UPDATE ON departments
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert some default departments
INSERT INTO departments (tenant_key, code, name) VALUES 
('demo', 'CSE', 'Computer Science Engineering'),
('demo', 'ECE', 'Electronics & Communication Engineering'),
('demo', 'EEE', 'Electrical & Electronics Engineering'),
('demo', 'ME', 'Mechanical Engineering'),
('demo', 'CE', 'Civil Engineering'),
('demo', 'BSH', 'Basic Sciences & Humanities'),
('demo', 'MBA', 'Master of Business Administration'),
('demo', 'MCA', 'Master of Computer Applications')
ON CONFLICT DO NOTHING;
