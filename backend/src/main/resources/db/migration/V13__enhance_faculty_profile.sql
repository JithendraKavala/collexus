-- V13: Enhance faculty profile with comprehensive fields
-- Add new columns to users table for enhanced faculty profiles

-- Personal and employment details
ALTER TABLE users ADD COLUMN IF NOT EXISTS date_of_birth DATE;
ALTER TABLE users ADD COLUMN IF NOT EXISTS date_of_joining DATE;
ALTER TABLE users ADD COLUMN IF NOT EXISTS present_status VARCHAR(100);
ALTER TABLE users ADD COLUMN IF NOT EXISTS number_of_promotions INTEGER DEFAULT 0;
ALTER TABLE users ADD COLUMN IF NOT EXISTS academic_experience_years INTEGER DEFAULT 0;
ALTER TABLE users ADD COLUMN IF NOT EXISTS industry_experience_years INTEGER DEFAULT 0;
ALTER TABLE users ADD COLUMN IF NOT EXISTS total_experience_years INTEGER DEFAULT 0;

-- Academic achievements
ALTER TABLE users ADD COLUMN IF NOT EXISTS international_journals_count INTEGER DEFAULT 0;
ALTER TABLE users ADD COLUMN IF NOT EXISTS conference_papers_count INTEGER DEFAULT 0;
ALTER TABLE users ADD COLUMN IF NOT EXISTS national_journals_count INTEGER DEFAULT 0;
ALTER TABLE users ADD COLUMN IF NOT EXISTS books_book_chapters_count INTEGER DEFAULT 0;
ALTER TABLE users ADD COLUMN IF NOT EXISTS conference_reviewer_count INTEGER DEFAULT 0;
ALTER TABLE users ADD COLUMN IF NOT EXISTS nptel_certifications_count INTEGER DEFAULT 0;
ALTER TABLE users ADD COLUMN IF NOT EXISTS patents_granted_count INTEGER DEFAULT 0;
ALTER TABLE users ADD COLUMN IF NOT EXISTS patents_published_count INTEGER DEFAULT 0;
ALTER TABLE users ADD COLUMN IF NOT EXISTS workshops_conducted_count INTEGER DEFAULT 0;
ALTER TABLE users ADD COLUMN IF NOT EXISTS workshops_attended_count INTEGER DEFAULT 0;
ALTER TABLE users ADD COLUMN IF NOT EXISTS phd_supervised_count INTEGER DEFAULT 0;
ALTER TABLE users ADD COLUMN IF NOT EXISTS phd_supervising_count INTEGER DEFAULT 0;
ALTER TABLE users ADD COLUMN IF NOT EXISTS professional_memberships_count INTEGER DEFAULT 0;

-- Additional profile fields
ALTER TABLE users ADD COLUMN IF NOT EXISTS photo_url TEXT;
ALTER TABLE users ADD COLUMN IF NOT EXISTS signature_url TEXT;
ALTER TABLE users ADD COLUMN IF NOT EXISTS address_line1 VARCHAR(255);
ALTER TABLE users ADD COLUMN IF NOT EXISTS address_line2 VARCHAR(255);
ALTER TABLE users ADD COLUMN IF NOT EXISTS city VARCHAR(100);
ALTER TABLE users ADD COLUMN IF NOT EXISTS state VARCHAR(100);
ALTER TABLE users ADD COLUMN IF NOT EXISTS pincode VARCHAR(10);
ALTER TABLE users ADD COLUMN IF NOT EXISTS orcid_id VARCHAR(50);
ALTER TABLE users ADD COLUMN IF NOT EXISTS google_scholar_id VARCHAR(100);
ALTER TABLE users ADD COLUMN IF NOT EXISTS linkedin_url TEXT;
ALTER TABLE users ADD COLUMN IF NOT EXISTS research_interests TEXT;
ALTER TABLE users ADD COLUMN IF NOT EXISTS specializations TEXT;

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_users_department_id ON users(department_id);
CREATE INDEX IF NOT EXISTS idx_users_designation ON users(designation);
CREATE INDEX IF NOT EXISTS idx_users_experience_years ON users(experience_years);
CREATE INDEX IF NOT EXISTS idx_users_date_of_joining ON users(date_of_joining);

-- Add comments for documentation
COMMENT ON COLUMN users.date_of_birth IS 'Faculty date of birth';
COMMENT ON COLUMN users.date_of_joining IS 'Date when faculty joined the institution';
COMMENT ON COLUMN users.present_status IS 'Current designation/status of faculty';
COMMENT ON COLUMN users.number_of_promotions IS 'Number of promotions since joining';
COMMENT ON COLUMN users.academic_experience_years IS 'Years of academic experience';
COMMENT ON COLUMN users.industry_experience_years IS 'Years of industry experience';
COMMENT ON COLUMN users.total_experience_years IS 'Total years of experience';
COMMENT ON COLUMN users.international_journals_count IS 'Number of international journal publications';
COMMENT ON COLUMN users.conference_papers_count IS 'Number of conference papers';
COMMENT ON COLUMN users.national_journals_count IS 'Number of national journal publications';
COMMENT ON COLUMN users.books_book_chapters_count IS 'Number of books/book chapters authored';
COMMENT ON COLUMN users.conference_reviewer_count IS 'Number of conference reviewerships';
COMMENT ON COLUMN users.nptel_certifications_count IS 'Number of NPTEL certifications';
COMMENT ON COLUMN users.patents_granted_count IS 'Number of patents granted';
COMMENT ON COLUMN users.patents_published_count IS 'Number of patents published';
COMMENT ON COLUMN users.workshops_conducted_count IS 'Number of workshops conducted';
COMMENT ON COLUMN users.workshops_attended_count IS 'Number of workshops attended';
COMMENT ON COLUMN users.phd_supervised_count IS 'Number of PhD students supervised';
COMMENT ON COLUMN users.phd_supervising_count IS 'Number of PhD students currently supervising';
COMMENT ON COLUMN users.professional_memberships_count IS 'Number of professional memberships';
COMMENT ON COLUMN users.photo_url IS 'URL to faculty photo';
COMMENT ON COLUMN users.signature_url IS 'URL to faculty signature';
COMMENT ON COLUMN users.research_interests IS 'Research interests and areas of expertise';
COMMENT ON COLUMN users.specializations IS 'Academic specializations and focus areas';






