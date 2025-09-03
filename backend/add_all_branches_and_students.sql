-- Comprehensive script to add all 22 branches and students across all years
-- with proper semester distribution (odd/even semesters per year)

-- First, ensure we have all departments
INSERT INTO departments (tenant_key, code, name, created_at, updated_at) VALUES
('demo', 'CSE', 'Computer Science and Engineering', NOW(), NOW()),
('demo', 'ECE', 'Electronics and Communication Engineering', NOW(), NOW()),
('demo', 'EEE', 'Electrical and Electronics Engineering', NOW(), NOW()),
('demo', 'ME', 'Mechanical Engineering', NOW(), NOW()),
('demo', 'CE', 'Civil Engineering', NOW(), NOW()),
('demo', 'IT', 'Information Technology', NOW(), NOW()),
('demo', 'AI', 'Artificial Intelligence', NOW(), NOW()),
('demo', 'DS', 'Data Science', NOW(), NOW()),
('demo', 'CS', 'Computer Science', NOW(), NOW()),
('demo', 'SE', 'Software Engineering', NOW(), NOW()),
('demo', 'CSE-AI', 'Computer Science with AI', NOW(), NOW()),
('demo', 'CSE-DS', 'Computer Science with Data Science', NOW(), NOW())
ON CONFLICT (code) DO NOTHING;

-- Add all 22 branches for different programs
INSERT INTO branches (tenant_key, code, name, type, duration, department_id, description, is_active, created_at, updated_at) VALUES
-- B.Tech Programs (4 years)
('demo', 'CSE-BTECH', 'Computer Science and Engineering', 'B.Tech', 4, 
 (SELECT id FROM departments WHERE code = 'CSE'), 
 'Bachelor of Technology in Computer Science and Engineering', true, NOW(), NOW()),
 
('demo', 'ECE-BTECH', 'Electronics and Communication Engineering', 'B.Tech', 4,
 (SELECT id FROM departments WHERE code = 'ECE'),
 'Bachelor of Technology in Electronics and Communication Engineering', true, NOW(), NOW()),
 
('demo', 'EEE-BTECH', 'Electrical and Electronics Engineering', 'B.Tech', 4,
 (SELECT id FROM departments WHERE code = 'EEE'),
 'Bachelor of Technology in Electrical and Electronics Engineering', true, NOW(), NOW()),
 
('demo', 'ME-BTECH', 'Mechanical Engineering', 'B.Tech', 4,
 (SELECT id FROM departments WHERE code = 'ME'),
 'Bachelor of Technology in Mechanical Engineering', true, NOW(), NOW()),
 
('demo', 'CE-BTECH', 'Civil Engineering', 'B.Tech', 4,
 (SELECT id FROM departments WHERE code = 'CE'),
 'Bachelor of Technology in Civil Engineering', true, NOW(), NOW()),
 
('demo', 'IT-BTECH', 'Information Technology', 'B.Tech', 4,
 (SELECT id FROM departments WHERE code = 'IT'),
 'Bachelor of Technology in Information Technology', true, NOW(), NOW()),
 
('demo', 'AI-BTECH', 'Artificial Intelligence', 'B.Tech', 4,
 (SELECT id FROM departments WHERE code = 'AI'),
 'Bachelor of Technology in Artificial Intelligence', true, NOW(), NOW()),
 
('demo', 'DS-BTECH', 'Data Science', 'B.Tech', 4,
 (SELECT id FROM departments WHERE code = 'DS'),
 'Bachelor of Technology in Data Science', true, NOW(), NOW()),
 
('demo', 'CS-BTECH', 'Computer Science', 'B.Tech', 4,
 (SELECT id FROM departments WHERE code = 'CS'),
 'Bachelor of Technology in Computer Science', true, NOW(), NOW()),
 
('demo', 'SE-BTECH', 'Software Engineering', 'B.Tech', 4,
 (SELECT id FROM departments WHERE code = 'SE'),
 'Bachelor of Technology in Software Engineering', true, NOW(), NOW()),
 
('demo', 'CSE-AI-BTECH', 'Computer Science with AI', 'B.Tech', 4,
 (SELECT id FROM departments WHERE code = 'CSE-AI'),
 'Bachelor of Technology in Computer Science with AI', true, NOW(), NOW()),
 
('demo', 'CSE-DS-BTECH', 'Computer Science with Data Science', 'B.Tech', 4,
 (SELECT id FROM departments WHERE code = 'CSE-DS'),
 'Bachelor of Technology in Computer Science with Data Science', true, NOW(), NOW()),

-- M.Tech Programs (2 years)
('demo', 'CSE-MTECH', 'Computer Science and Engineering', 'M.Tech', 2,
 (SELECT id FROM departments WHERE code = 'CSE'),
 'Master of Technology in Computer Science and Engineering', true, NOW(), NOW()),
 
('demo', 'ECE-MTECH', 'Electronics and Communication Engineering', 'M.Tech', 2,
 (SELECT id FROM departments WHERE code = 'ECE'),
 'Master of Technology in Electronics and Communication Engineering', true, NOW(), NOW()),
 
('demo', 'EEE-MTECH', 'Electrical and Electronics Engineering', 'M.Tech', 2,
 (SELECT id FROM departments WHERE code = 'EEE'),
 'Master of Technology in Electrical and Electronics Engineering', true, NOW(), NOW()),
 
('demo', 'ME-MTECH', 'Mechanical Engineering', 'M.Tech', 2,
 (SELECT id FROM departments WHERE code = 'ME'),
 'Master of Technology in Mechanical Engineering', true, NOW(), NOW()),
 
('demo', 'CE-MTECH', 'Civil Engineering', 'M.Tech', 2,
 (SELECT id FROM departments WHERE code = 'CE'),
 'Master of Technology in Civil Engineering', true, NOW(), NOW()),

-- Diploma Programs (3 years)
('demo', 'CSE-DIPLOMA', 'Computer Science and Engineering', 'Diploma', 3,
 (SELECT id FROM departments WHERE code = 'CSE'),
 'Diploma in Computer Science and Engineering', true, NOW(), NOW()),
 
('demo', 'ECE-DIPLOMA', 'Electronics and Communication Engineering', 'Diploma', 3,
 (SELECT id FROM departments WHERE code = 'ECE'),
 'Diploma in Electronics and Communication Engineering', true, NOW(), NOW()),
 
('demo', 'ME-DIPLOMA', 'Mechanical Engineering', 'Diploma', 3,
 (SELECT id FROM departments WHERE code = 'ME'),
 'Diploma in Mechanical Engineering', true, NOW(), NOW()),
 
('demo', 'CE-DIPLOMA', 'Civil Engineering', 'Diploma', 3,
 (SELECT id FROM departments WHERE code = 'CE'),
 'Diploma in Civil Engineering', true, NOW(), NOW()),

-- BCA Program (3 years)
('demo', 'BCA', 'Bachelor of Computer Applications', 'BCA', 3,
 (SELECT id FROM departments WHERE code = 'CS'),
 'Bachelor of Computer Applications', true, NOW(), NOW()),

-- MCA Program (2 years)
('demo', 'MCA', 'Master of Computer Applications', 'MCA', 2,
 (SELECT id FROM departments WHERE code = 'CS'),
 'Master of Computer Applications', true, NOW(), NOW())
ON CONFLICT (code) DO NOTHING;

-- Function to generate students for all branches and years
CREATE OR REPLACE FUNCTION generate_all_students()
RETURNS VOID AS $$
DECLARE
    branch_record RECORD;
    current_year INTEGER;
    semester_num INTEGER;
    student_count INTEGER;
    current_student_id BIGINT;
    admission_year INTEGER;
    first_name TEXT;
    last_name TEXT;
    student_name TEXT;
    city TEXT;
    state TEXT;
    first_names TEXT[] := ARRAY['Aarav', 'Aditi', 'Arjun', 'Ananya', 'Dev', 'Diya', 'Ishaan', 'Kavya', 'Krishna', 'Mira', 'Neha', 'Priya', 'Rahul', 'Riya', 'Sahil', 'Sanvi', 'Ved', 'Zara', 'Aryan', 'Avni', 'Bhavya', 'Chirag', 'Disha', 'Esha', 'Farhan', 'Gauri', 'Harsh', 'Ira', 'Jai', 'Kashvi'];
    last_names TEXT[] := ARRAY['Sharma', 'Patel', 'Singh', 'Kumar', 'Verma', 'Gupta', 'Joshi', 'Yadav', 'Kaur', 'Reddy', 'Mishra', 'Choudhury', 'Malhotra', 'Kapoor', 'Tiwari', 'Bhatt', 'Nair', 'Menon', 'Iyer', 'Pillai', 'Chopra', 'Saxena', 'Agarwal', 'Jain', 'Mehta', 'Gandhi', 'Khan', 'Ali', 'Hussain', 'Ahmed'];
    cities TEXT[] := ARRAY['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Kolkata', 'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow', 'Kanpur', 'Nagpur', 'Indore', 'Thane', 'Bhopal', 'Visakhapatnam', 'Pimpri-Chinchwad', 'Patna', 'Vadodara', 'Ghaziabad', 'Surat', 'Nashik', 'Faridabad', 'Aurangabad', 'Rajkot', 'Meerut', 'Jabalpur', 'Gwalior', 'Coimbatore', 'Vijayawada'];
    states TEXT[] := ARRAY['Maharashtra', 'Delhi', 'Karnataka', 'Telangana', 'Tamil Nadu', 'West Bengal', 'Maharashtra', 'Gujarat', 'Rajasthan', 'Uttar Pradesh', 'Uttar Pradesh', 'Maharashtra', 'Madhya Pradesh', 'Maharashtra', 'Madhya Pradesh', 'Andhra Pradesh', 'Maharashtra', 'Bihar', 'Gujarat', 'Uttar Pradesh', 'Gujarat', 'Maharashtra', 'Haryana', 'Maharashtra', 'Gujarat', 'Uttar Pradesh', 'Madhya Pradesh', 'Madhya Pradesh', 'Tamil Nadu', 'Andhra Pradesh'];
BEGIN
    -- Loop through each branch
    FOR branch_record IN SELECT * FROM branches WHERE tenant_key = 'demo' LOOP
        -- Loop through years (2020 to 2024 for B.Tech, 2022-2024 for M.Tech, 2021-2024 for Diploma/BCA, 2023-2024 for MCA)
        FOR current_year IN 2020..2024 LOOP
            -- Determine max semesters based on program type and current year
            IF branch_record.type = 'B.Tech' THEN
                -- B.Tech: 8 semesters (4 years)
                IF current_year <= 2024 THEN
                    FOR semester_num IN 1..8 LOOP
                        -- Only add students for semesters that would exist for this admission year
                        IF (2024 - current_year) * 2 + semester_num <= 8 THEN
                            -- Generate 20-30 students per semester per branch
                            student_count := 20 + (random() * 10)::INTEGER;
                            admission_year := current_year;
                            
                            -- Generate students for this semester
                            PERFORM generate_students_for_semester(branch_record, semester_num, student_count, admission_year, first_names, last_names, cities, states);
                        END IF;
                    END LOOP;
                END IF;
            ELSIF branch_record.type = 'M.Tech' THEN
                -- M.Tech: 4 semesters (2 years)
                IF current_year >= 2022 AND current_year <= 2024 THEN
                    FOR semester_num IN 1..4 LOOP
                        -- Only add students for semesters that would exist for this admission year
                        IF (2024 - current_year) * 2 + semester_num <= 4 THEN
                            student_count := 15 + (random() * 10)::INTEGER;
                            admission_year := current_year;
                            
                            PERFORM generate_students_for_semester(branch_record, semester_num, student_count, admission_year, first_names, last_names, cities, states);
                        END IF;
                    END LOOP;
                END IF;
            ELSIF branch_record.type = 'Diploma' OR branch_record.type = 'BCA' THEN
                -- Diploma/BCA: 6 semesters (3 years)
                IF current_year >= 2021 AND current_year <= 2024 THEN
                    FOR semester_num IN 1..6 LOOP
                        -- Only add students for semesters that would exist for this admission year
                        IF (2024 - current_year) * 2 + semester_num <= 6 THEN
                            student_count := 18 + (random() * 12)::INTEGER;
                            admission_year := current_year;
                            
                            PERFORM generate_students_for_semester(branch_record, semester_num, student_count, admission_year, first_names, last_names, cities, states);
                        END IF;
                    END LOOP;
                END IF;
            ELSIF branch_record.type = 'MCA' THEN
                -- MCA: 4 semesters (2 years)
                IF current_year >= 2023 AND current_year <= 2024 THEN
                    FOR semester_num IN 1..4 LOOP
                        -- Only add students for semesters that would exist for this admission year
                        IF (2024 - current_year) * 2 + semester_num <= 4 THEN
                            student_count := 12 + (random() * 8)::INTEGER;
                            admission_year := current_year;
                            
                            PERFORM generate_students_for_semester(branch_record, semester_num, student_count, admission_year, first_names, last_names, cities, states);
                        END IF;
                    END LOOP;
                END IF;
            END IF;
        END LOOP;
    END LOOP;
END;
$$ LANGUAGE plpgsql;

-- Helper function to generate students for a specific semester
CREATE OR REPLACE FUNCTION generate_students_for_semester(
    branch_record RECORD,
    semester_num INTEGER,
    student_count INTEGER,
    admission_year INTEGER,
    first_names TEXT[],
    last_names TEXT[],
    cities TEXT[],
    states TEXT[]
)
RETURNS VOID AS $$
DECLARE
    i INTEGER;
    current_student_id BIGINT;
    first_name TEXT;
    last_name TEXT;
    student_name TEXT;
    city TEXT;
    state TEXT;
BEGIN
    FOR i IN 1..student_count LOOP
        -- Generate unique student ID
        SELECT nextval('users_id_seq') INTO current_student_id;
        
        -- Generate random name
        first_name := first_names[1 + (random() * (array_length(first_names, 1) - 1))::INTEGER];
        last_name := last_names[1 + (random() * (array_length(last_names, 1) - 1))::INTEGER];
        student_name := first_name || ' ' || last_name;
        
        -- Generate random city and state
        city := cities[1 + (random() * (array_length(cities, 1) - 1))::INTEGER];
        state := states[1 + (random() * (array_length(states, 1) - 1))::INTEGER];
        
        -- Insert user record
        INSERT INTO users (id, tenant_key, name, email, password, active, created_at, updated_at) VALUES (
            current_student_id,
            'demo',
            student_name,
            'student' || current_student_id || '@collexus.edu',
            '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', -- password: password
            true,
            NOW(),
            NOW()
        );
        
        -- Insert user role
        INSERT INTO user_roles (user_id, role) VALUES (current_student_id, 'STUDENT');
        
        -- Insert student profile
        INSERT INTO student_profiles (
            user_id, roll_number, admission_number, course, semester, 
            date_of_birth, gender, religion, nationality, caste_category,
            last_studied_institute, date_of_joining, phone_number, 
            personal_email, college_email, aadhaar_number, abc_id,
            correspondence_address, permanent_address,
            parent_father_name, parent_father_occupation, parent_father_phone,
            parent_father_email, parent_mother_name, parent_mother_occupation,
            parent_mother_phone, parent_mother_email, parent_annual_income,
            guardian_name, guardian_phone, guardian_address, status,
            branch, program, batch_year, caste, category, seat_type,
            entrance_type, rank, joining_date, blood_group, address_line1,
            address_line2, city, state, pincode, parent_name, parent_phone,
            parent_email, parent_occupation, annual_income, emergency_contact_name,
            emergency_contact_phone, hostel_needed, hostel_assigned, is_public_profile,
            created_at, updated_at
        ) VALUES (
            current_student_id,
            'R' || LPAD(current_student_id::TEXT, 6, '0'),
            'ADM' || LPAD(current_student_id::TEXT, 6, '0'),
            branch_record.name,
            semester_num,
            (CURRENT_DATE - INTERVAL '18 years' - (random() * INTERVAL '2 years'))::DATE,
            CASE WHEN random() > 0.5 THEN 'Male' ELSE 'Female' END,
            CASE (random() * 4)::INTEGER 
                WHEN 0 THEN 'Hindu'
                WHEN 1 THEN 'Muslim'
                WHEN 2 THEN 'Christian'
                WHEN 3 THEN 'Sikh'
                ELSE 'Other'
            END,
            'Indian',
            CASE (random() * 4)::INTEGER
                WHEN 0 THEN 'General'
                WHEN 1 THEN 'OBC'
                WHEN 2 THEN 'SC'
                WHEN 3 THEN 'ST'
                ELSE 'Other'
            END,
            'High School',
            (CURRENT_DATE - INTERVAL '1 year' - (random() * INTERVAL '6 months'))::DATE,
            '+91' || (9000000000 + (random() * 999999999)::BIGINT)::TEXT,
            'student' || current_student_id || '@gmail.com',
            'student' || current_student_id || '@collexus.edu',
            LPAD((random() * 999999999999)::BIGINT::TEXT, 12, '0'),
            'ABC' || LPAD(current_student_id::TEXT, 6, '0'),
            '123 Main Street, ' || city,
            '456 Permanent Address, ' || city,
            'Mr. ' || last_name,
            CASE (random() * 4)::INTEGER
                WHEN 0 THEN 'Engineer'
                WHEN 1 THEN 'Doctor'
                WHEN 2 THEN 'Teacher'
                WHEN 3 THEN 'Business'
                ELSE 'Other'
            END,
            '+91' || (9000000000 + (random() * 999999999)::BIGINT)::TEXT,
            'parent' || current_student_id || '@gmail.com',
            'Mrs. ' || last_name,
            CASE (random() * 3)::INTEGER
                WHEN 0 THEN 'Homemaker'
                WHEN 1 THEN 'Teacher'
                WHEN 2 THEN 'Nurse'
                ELSE 'Other'
            END,
            '+91' || (9000000000 + (random() * 999999999)::BIGINT)::TEXT,
            'mother' || current_student_id || '@gmail.com',
            (500000 + (random() * 1500000))::DECIMAL(12,2),
            'Mr. ' || last_name,
            '+91' || (9000000000 + (random() * 999999999)::BIGINT)::TEXT,
            'Guardian Address, ' || city,
            'ACTIVE',
            branch_record.name,
            branch_record.type,
            admission_year,
            CASE (random() * 4)::INTEGER
                WHEN 0 THEN 'General'
                WHEN 1 THEN 'OBC'
                WHEN 2 THEN 'SC'
                WHEN 3 THEN 'ST'
                ELSE 'Other'
            END,
            CASE (random() * 4)::INTEGER
                WHEN 0 THEN 'General'
                WHEN 1 THEN 'OBC'
                WHEN 2 THEN 'SC'
                WHEN 3 THEN 'ST'
                ELSE 'Other'
            END,
            CASE (random() * 2)::INTEGER
                WHEN 0 THEN 'Merit'
                WHEN 1 THEN 'Management'
                ELSE 'NRI'
            END,
            CASE (random() * 2)::INTEGER
                WHEN 0 THEN 'JEE Main'
                WHEN 1 THEN 'CET'
                ELSE 'Direct'
            END,
            (1000 + (random() * 50000))::INTEGER,
            (CURRENT_DATE - INTERVAL '1 year' - (random() * INTERVAL '6 months'))::DATE,
            CASE (random() * 7)::INTEGER
                WHEN 0 THEN 'A+'
                WHEN 1 THEN 'A-'
                WHEN 2 THEN 'B+'
                WHEN 3 THEN 'B-'
                WHEN 4 THEN 'AB+'
                WHEN 5 THEN 'AB-'
                WHEN 6 THEN 'O+'
                ELSE 'O-'
            END,
            '123 Main Street',
            'Apartment ' || (random() * 999)::INTEGER,
            city,
            state,
            LPAD((random() * 999999)::INTEGER::TEXT, 6, '0'),
            'Mr. ' || last_name,
            '+91' || (9000000000 + (random() * 999999999)::BIGINT)::TEXT,
            'parent' || current_student_id || '@gmail.com',
            CASE (random() * 4)::INTEGER
                WHEN 0 THEN 'Engineer'
                WHEN 1 THEN 'Doctor'
                WHEN 2 THEN 'Teacher'
                WHEN 3 THEN 'Business'
                ELSE 'Other'
            END,
            (500000 + (random() * 1500000))::DECIMAL(12,2),
            'Emergency Contact',
            '+91' || (9000000000 + (random() * 999999999)::BIGINT)::TEXT,
            CASE WHEN random() > 0.7 THEN true ELSE false END,
            CASE WHEN random() > 0.5 THEN true ELSE false END,
            CASE WHEN random() > 0.8 THEN true ELSE false END,
            NOW(),
            NOW()
        );
        
        -- Add education records for some students
        IF random() > 0.3 THEN
            INSERT INTO education_records (
                student_profile_id, qualification, board, ht_no, year_of_pass,
                institute, max_marks, obtained_marks, percentage, grade_points
            ) VALUES (
                current_student_id,
                'Higher Secondary',
                'CBSE',
                'HT' || LPAD(current_student_id::TEXT, 6, '0'),
                admission_year - 2,
                'Delhi Public School',
                500,
                (400 + (random() * 100))::INTEGER,
                (80 + (random() * 20))::DECIMAL(5,2),
                (8.0 + (random() * 2.0))::DECIMAL(3,1)
            );
        END IF;
    END LOOP;
END;
$$ LANGUAGE plpgsql;

-- Execute the function to generate all students
SELECT generate_all_students();

-- Drop the functions after use
DROP FUNCTION generate_all_students();
DROP FUNCTION generate_students_for_semester();

-- Display comprehensive summary
DO $$
DECLARE
    total_students INTEGER;
    branch_count INTEGER;
    department_count INTEGER;
    btech_students INTEGER;
    mtech_students INTEGER;
    diploma_students INTEGER;
    bca_students INTEGER;
    mca_students INTEGER;
BEGIN
    SELECT COUNT(*) INTO total_students FROM users WHERE id IN (SELECT user_id FROM user_roles WHERE role = 'STUDENT');
    SELECT COUNT(*) INTO branch_count FROM branches WHERE tenant_key = 'demo';
    SELECT COUNT(*) INTO department_count FROM departments WHERE tenant_key = 'demo';
    
    SELECT COUNT(*) INTO btech_students FROM student_profiles sp 
    JOIN users u ON sp.user_id = u.id 
    JOIN user_roles ur ON u.id = ur.user_id 
    WHERE ur.role = 'STUDENT' AND sp.program = 'B.Tech';
    
    SELECT COUNT(*) INTO mtech_students FROM student_profiles sp 
    JOIN users u ON sp.user_id = u.id 
    JOIN user_roles ur ON u.id = ur.user_id 
    WHERE ur.role = 'STUDENT' AND sp.program = 'M.Tech';
    
    SELECT COUNT(*) INTO diploma_students FROM student_profiles sp 
    JOIN users u ON sp.user_id = u.id 
    JOIN user_roles ur ON u.id = ur.user_id 
    WHERE ur.role = 'STUDENT' AND sp.program = 'Diploma';
    
    SELECT COUNT(*) INTO bca_students FROM student_profiles sp 
    JOIN users u ON sp.user_id = u.id 
    JOIN user_roles ur ON u.id = ur.user_id 
    WHERE ur.role = 'STUDENT' AND sp.program = 'BCA';
    
    SELECT COUNT(*) INTO mca_students FROM student_profiles sp 
    JOIN users u ON sp.user_id = u.id 
    JOIN user_roles ur ON u.id = ur.user_id 
    WHERE ur.role = 'STUDENT' AND sp.program = 'MCA';
    
    RAISE NOTICE '=== COMPREHENSIVE STUDENT DATA GENERATION COMPLETED ===';
    RAISE NOTICE 'Total students created: %', total_students;
    RAISE NOTICE 'Total branches: %', branch_count;
    RAISE NOTICE 'Total departments: %', department_count;
    RAISE NOTICE '';
    RAISE NOTICE '=== STUDENT DISTRIBUTION BY PROGRAM ===';
    RAISE NOTICE 'B.Tech students: %', btech_students;
    RAISE NOTICE 'M.Tech students: %', mtech_students;
    RAISE NOTICE 'Diploma students: %', diploma_students;
    RAISE NOTICE 'BCA students: %', bca_students;
    RAISE NOTICE 'MCA students: %', mca_students;
    RAISE NOTICE '';
    RAISE NOTICE '=== SEMESTER DISTRIBUTION ===';
    RAISE NOTICE 'Students are distributed across odd (1,3,5,7) and even (2,4,6,8) semesters';
    RAISE NOTICE 'Each year has 2 semesters: Odd semester (Jul-Dec) and Even semester (Jan-Jun)';
END $$;

