-- Update Roll Numbers and Enable Student Login (Fixed Version)
-- Roll Number Pattern: YYA81ABBCC (10 characters, no separators)
-- YY: Last two digits of year
-- A81A: Fixed prefix
-- BB: Branch code (numbers)
-- CC: Student position in alphabetical order (01-99, then A1, A2, etc.)

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Create function to generate proper roll numbers
CREATE OR REPLACE FUNCTION generate_roll_number(
    student_year INTEGER,
    branch_name TEXT,
    student_position INTEGER
) RETURNS TEXT AS $$
DECLARE
    year_suffix TEXT;
    branch_code TEXT;
    position_code TEXT;
BEGIN
    -- Get last two digits of year
    year_suffix := RIGHT(student_year::TEXT, 2);
    
    -- Map branch names to numeric codes
    CASE branch_name
        WHEN 'Computer Science and Engineering' THEN branch_code := '01';
        WHEN 'Computer Science Engineering' THEN branch_code := '01';
        WHEN 'Computer Science' THEN branch_code := '01';
        WHEN 'CSE' THEN branch_code := '01';
        WHEN 'Electronics and Communication Engineering' THEN branch_code := '02';
        WHEN 'Electronics & Communication Engineering' THEN branch_code := '02';
        WHEN 'ECE' THEN branch_code := '02';
        WHEN 'Mechanical Engineering' THEN branch_code := '03';
        WHEN 'MECH' THEN branch_code := '03';
        WHEN 'Civil Engineering' THEN branch_code := '04';
        WHEN 'Electrical and Electronics Engineering' THEN branch_code := '05';
        WHEN 'Electrical & Electronics Engineering' THEN branch_code := '05';
        WHEN 'Information Technology' THEN branch_code := '06';
        WHEN 'Software Engineering' THEN branch_code := '07';
        WHEN 'Artificial Intelligence & Machine Learning' THEN branch_code := '08';
        WHEN 'Artificial Intelligence' THEN branch_code := '08';
        WHEN 'AIML' THEN branch_code := '08';
        WHEN 'Data Science' THEN branch_code := '09';
        WHEN 'Computer Science & Artificial Intelligence' THEN branch_code := '10';
        WHEN 'Computer Science with AI' THEN branch_code := '10';
        WHEN 'Computer Science with Data Science' THEN branch_code := '10';
        WHEN 'Computer Science & Technology' THEN branch_code := '11';
        WHEN 'Artificial Intelligence & Data Science' THEN branch_code := '12';
        WHEN 'Bachelor of Computer Applications' THEN branch_code := '13';
        WHEN 'BCA' THEN branch_code := '13';
        WHEN 'Master of Computer Applications' THEN branch_code := '14';
        WHEN 'MCA' THEN branch_code := '14';
        ELSE branch_code := '99'; -- Default for unknown branches
    END CASE;
    
    -- Generate position code (01-99, then A1, A2, etc.)
    IF student_position <= 99 THEN
        position_code := LPAD(student_position::TEXT, 2, '0');
    ELSE
        -- For positions > 99, use A1, A2, etc.
        position_code := 'A' || ((student_position - 99)::TEXT);
    END IF;
    
    -- Return complete roll number
    RETURN year_suffix || 'A81A' || branch_code || position_code;
END;
$$ LANGUAGE plpgsql;

-- Create function to update all roll numbers
CREATE OR REPLACE FUNCTION update_all_roll_numbers() RETURNS VOID AS $$
DECLARE
    student_record RECORD;
    new_roll_number TEXT;
    position_counter INTEGER;
    current_branch TEXT;
    current_year INTEGER;
BEGIN
    RAISE NOTICE 'Starting roll number update...';
    
    -- Update roll numbers for each branch and year combination
    FOR student_record IN 
        SELECT DISTINCT branch, batch_year 
        FROM student_profiles 
        ORDER BY branch, batch_year
    LOOP
        current_branch := student_record.branch;
        current_year := student_record.batch_year;
        position_counter := 1;
        
        RAISE NOTICE 'Processing branch: %, year: %', current_branch, current_year;
        
        -- Update roll numbers for students in this branch/year, ordered alphabetically by name
        FOR student_record IN 
            SELECT user_id, name 
            FROM student_profiles 
            WHERE branch = current_branch AND batch_year = current_year
            ORDER BY name ASC
        LOOP
            new_roll_number := generate_roll_number(current_year, current_branch, position_counter);
            
            UPDATE student_profiles 
            SET roll_number = new_roll_number 
            WHERE user_id = student_record.user_id;
            
            position_counter := position_counter + 1;
        END LOOP;
        
        RAISE NOTICE 'Updated % students for branch: %, year: %', position_counter - 1, current_branch, current_year;
    END LOOP;
    
    RAISE NOTICE 'Roll number update completed!';
END;
$$ LANGUAGE plpgsql;

-- Create function to enable student login with default password
CREATE OR REPLACE FUNCTION enable_student_login() RETURNS VOID AS $$
DECLARE
    student_record RECORD;
    default_password TEXT := 'student123'; -- Default password for all students
    hashed_password TEXT;
BEGIN
    RAISE NOTICE 'Enabling student login with default password...';
    
    -- Hash the default password using SHA-256
    hashed_password := encode(digest(default_password, 'sha256'), 'hex');
    
    -- Update all student users with the default password
    FOR student_record IN 
        SELECT u.id, u.email, sp.roll_number, u.name
        FROM users u
        JOIN student_profiles sp ON u.id = sp.user_id
        WHERE u.password IS NULL OR u.password = '' OR u.password = 'demo'
    LOOP
        -- Update user with default password
        UPDATE users 
        SET password = hashed_password
        WHERE id = student_record.id;
        
        RAISE NOTICE 'Enabled login for student: % (Roll: %)', student_record.name, student_record.roll_number;
    END LOOP;
    
    RAISE NOTICE 'Student login setup completed!';
    RAISE NOTICE 'Default password for all students: %', default_password;
END;
$$ LANGUAGE plpgsql;

-- Execute the functions
SELECT update_all_roll_numbers();
SELECT enable_student_login();

-- Verify the results
SELECT 
    sp.roll_number,
    u.name,
    sp.branch,
    sp.batch_year,
    sp.semester,
    u.email,
    CASE 
        WHEN u.password IS NOT NULL AND u.password != '' AND u.password != 'demo' THEN 'Login Enabled'
        ELSE 'Login Disabled'
    END as login_status
FROM student_profiles sp
JOIN users u ON sp.user_id = u.id
ORDER BY sp.roll_number
LIMIT 20;

-- Show roll number pattern examples
SELECT 
    'Roll Number Pattern Examples:' as info,
    '' as roll_number,
    '' as description
UNION ALL
SELECT 
    'Format: YYA81ABBCC',
    '',
    'YY=Year, A81A=Fixed, BB=Branch, CC=Position'
UNION ALL
SELECT 
    'Example: 24A81A0101',
    '',
    '2024, CSE, 1st student'
UNION ALL
SELECT 
    'Example: 23A81A0205',
    '',
    '2023, ECE, 5th student'
UNION ALL
SELECT 
    'Example: 24A81A08A1',
    '',
    '2024, AIML, 100th student';

-- Show branch code mapping
SELECT 
    'Branch Code Mapping:' as info,
    '' as branch_name,
    '' as code
UNION ALL
SELECT 
    'Computer Science and Engineering',
    '01',
    ''
UNION ALL
SELECT 
    'Electronics and Communication Engineering',
    '02',
    ''
UNION ALL
SELECT 
    'Mechanical Engineering',
    '03',
    ''
UNION ALL
SELECT 
    'Civil Engineering',
    '04',
    ''
UNION ALL
SELECT 
    'Electrical and Electronics Engineering',
    '05',
    ''
UNION ALL
SELECT 
    'Information Technology',
    '06',
    ''
UNION ALL
SELECT 
    'Software Engineering',
    '07',
    ''
UNION ALL
SELECT 
    'Artificial Intelligence & Machine Learning',
    '08',
    ''
UNION ALL
SELECT 
    'Data Science',
    '09',
    ''
UNION ALL
SELECT 
    'Computer Science & Artificial Intelligence',
    '10',
    ''
UNION ALL
SELECT 
    'Computer Science & Technology',
    '11',
    ''
UNION ALL
SELECT 
    'Artificial Intelligence & Data Science',
    '12',
    ''
UNION ALL
SELECT 
    'Bachelor of Computer Applications',
    '13',
    ''
UNION ALL
SELECT 
    'Master of Computer Applications',
    '14',
    '';

-- Clean up functions
DROP FUNCTION IF EXISTS generate_roll_number(INTEGER, TEXT, INTEGER);
DROP FUNCTION IF EXISTS update_all_roll_numbers();
DROP FUNCTION IF EXISTS enable_student_login();
