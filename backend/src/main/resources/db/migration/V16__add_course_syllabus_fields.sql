-- V16__add_course_syllabus_fields.sql
-- Add comprehensive syllabus fields to courses table

ALTER TABLE courses 
ADD COLUMN IF NOT EXISTS regulation VARCHAR(10),
ADD COLUMN IF NOT EXISTS lectures INTEGER,
ADD COLUMN IF NOT EXISTS tutorials INTEGER,
ADD COLUMN IF NOT EXISTS practicals INTEGER,
ADD COLUMN IF NOT EXISTS course_outcomes TEXT,
ADD COLUMN IF NOT EXISTS units TEXT,
ADD COLUMN IF NOT EXISTS textbooks TEXT,
ADD COLUMN IF NOT EXISTS reference_books TEXT;

-- Add comments for the new columns
COMMENT ON COLUMN courses.regulation IS 'Academic regulation version (e.g., V20)';
COMMENT ON COLUMN courses.lectures IS 'Number of lecture hours per week';
COMMENT ON COLUMN courses.tutorials IS 'Number of tutorial hours per week';
COMMENT ON COLUMN courses.practicals IS 'Number of practical hours per week';
COMMENT ON COLUMN courses.course_outcomes IS 'JSON string containing course outcomes (COs)';
COMMENT ON COLUMN courses.units IS 'JSON string containing unit-wise syllabus breakdown';
COMMENT ON COLUMN courses.textbooks IS 'JSON string containing prescribed textbooks';
COMMENT ON COLUMN courses.reference_books IS 'JSON string containing reference books';

-- Update existing courses with default values
UPDATE courses 
SET 
    regulation = 'V20',
    lectures = 3,
    tutorials = 0,
    practicals = 0,
    course_outcomes = '[]',
    units = '[]',
    textbooks = '[]',
    reference_books = '[]'
WHERE regulation IS NULL;

-- Make regulation not null after setting default values
ALTER TABLE courses ALTER COLUMN regulation SET NOT NULL;
ALTER TABLE courses ALTER COLUMN lectures SET NOT NULL;
ALTER TABLE courses ALTER COLUMN tutorials SET NOT NULL;
ALTER TABLE courses ALTER COLUMN practicals SET NOT NULL;
ALTER TABLE courses ALTER COLUMN course_outcomes SET NOT NULL;
ALTER TABLE courses ALTER COLUMN units SET NOT NULL;
ALTER TABLE courses ALTER COLUMN textbooks SET NOT NULL;
ALTER TABLE courses ALTER COLUMN reference_books SET NOT NULL;




