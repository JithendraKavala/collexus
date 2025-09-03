-- Add missing documents column to student_profiles table
ALTER TABLE student_profiles 
ADD COLUMN IF NOT EXISTS documents JSONB;

