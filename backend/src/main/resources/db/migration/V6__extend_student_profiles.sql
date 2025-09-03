-- Extend student_profiles table with comprehensive enrollment fields
ALTER TABLE student_profiles 
ADD COLUMN IF NOT EXISTS admission_number VARCHAR(50) UNIQUE,
ADD COLUMN IF NOT EXISTS course VARCHAR(100),
ADD COLUMN IF NOT EXISTS semester INTEGER,
ADD COLUMN IF NOT EXISTS date_of_birth DATE,
ADD COLUMN IF NOT EXISTS gender VARCHAR(20),
ADD COLUMN IF NOT EXISTS religion VARCHAR(100),
ADD COLUMN IF NOT EXISTS nationality VARCHAR(100),
ADD COLUMN IF NOT EXISTS caste_category VARCHAR(100),
ADD COLUMN IF NOT EXISTS cet_rank INTEGER,
ADD COLUMN IF NOT EXISTS last_studied_institute VARCHAR(255),
ADD COLUMN IF NOT EXISTS date_of_joining DATE,
ADD COLUMN IF NOT EXISTS phone_number VARCHAR(20),
ADD COLUMN IF NOT EXISTS personal_email VARCHAR(255),
ADD COLUMN IF NOT EXISTS college_email VARCHAR(255),
ADD COLUMN IF NOT EXISTS linkedin_profile VARCHAR(255),
ADD COLUMN IF NOT EXISTS aadhaar_number VARCHAR(12),
ADD COLUMN IF NOT EXISTS abc_id VARCHAR(50),
ADD COLUMN IF NOT EXISTS bank_account_no VARCHAR(50),
ADD COLUMN IF NOT EXISTS ration_card_no VARCHAR(50),
ADD COLUMN IF NOT EXISTS reimbursement BOOLEAN DEFAULT FALSE,
ADD COLUMN IF NOT EXISTS hostel_name VARCHAR(100),
ADD COLUMN IF NOT EXISTS hostel_block VARCHAR(50),
ADD COLUMN IF NOT EXISTS hostel_room_no VARCHAR(20),
ADD COLUMN IF NOT EXISTS correspondence_address TEXT,
ADD COLUMN IF NOT EXISTS permanent_address TEXT,
ADD COLUMN IF NOT EXISTS parent_father_name VARCHAR(255),
ADD COLUMN IF NOT EXISTS parent_father_occupation VARCHAR(100),
ADD COLUMN IF NOT EXISTS parent_father_phone VARCHAR(20),
ADD COLUMN IF NOT EXISTS parent_father_email VARCHAR(255),
ADD COLUMN IF NOT EXISTS parent_mother_name VARCHAR(255),
ADD COLUMN IF NOT EXISTS parent_mother_occupation VARCHAR(100),
ADD COLUMN IF NOT EXISTS parent_mother_phone VARCHAR(20),
ADD COLUMN IF NOT EXISTS parent_mother_email VARCHAR(255),
ADD COLUMN IF NOT EXISTS parent_annual_income DOUBLE PRECISION,
ADD COLUMN IF NOT EXISTS guardian_name VARCHAR(255),
ADD COLUMN IF NOT EXISTS guardian_phone VARCHAR(20),
ADD COLUMN IF NOT EXISTS guardian_address TEXT,
ADD COLUMN IF NOT EXISTS status VARCHAR(20) DEFAULT 'DRAFT',
ADD COLUMN IF NOT EXISTS documents JSONB;

-- Create education_records table
CREATE TABLE IF NOT EXISTS education_records (
    id BIGSERIAL PRIMARY KEY,
    student_profile_id BIGINT NOT NULL,
    qualification VARCHAR(100) NOT NULL,
    board VARCHAR(100),
    ht_no VARCHAR(50),
    year_of_pass INTEGER,
    institute VARCHAR(255),
    max_marks INTEGER,
    obtained_marks INTEGER,
    percentage DOUBLE PRECISION,
    grade_points DOUBLE PRECISION,
    document_url VARCHAR(500),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_profile_id) REFERENCES student_profiles(user_id) ON DELETE CASCADE
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_education_records_student_profile ON education_records(student_profile_id);
CREATE INDEX IF NOT EXISTS idx_student_profiles_admission_number ON student_profiles(admission_number);
CREATE INDEX IF NOT EXISTS idx_student_profiles_roll_number ON student_profiles(roll_number);
CREATE INDEX IF NOT EXISTS idx_student_profiles_aadhaar ON student_profiles(aadhaar_number);
CREATE INDEX IF NOT EXISTS idx_student_profiles_personal_email ON student_profiles(personal_email);

-- Add constraints
ALTER TABLE student_profiles 
ADD CONSTRAINT chk_aadhaar_length CHECK (aadhaar_number IS NULL OR LENGTH(aadhaar_number) = 12);

-- Add constraint to education_records table for year_of_pass
ALTER TABLE education_records 
ADD CONSTRAINT chk_year_of_pass CHECK (year_of_pass IS NULL OR year_of_pass <= EXTRACT(YEAR FROM CURRENT_DATE));

-- Update existing records to set default values
UPDATE student_profiles SET status = 'DRAFT' WHERE status IS NULL;
UPDATE student_profiles SET reimbursement = FALSE WHERE reimbursement IS NULL;
