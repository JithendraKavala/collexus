-- Simple script to add dummy students for every branch and semester

-- First, ensure we have departments
INSERT INTO departments (tenant_key, code, name, created_at, updated_at) VALUES
('demo', 'CSE', 'Computer Science and Engineering', NOW(), NOW()),
('demo', 'ECE', 'Electronics and Communication Engineering', NOW(), NOW()),
('demo', 'EEE', 'Electrical and Electronics Engineering', NOW(), NOW()),
('demo', 'ME', 'Mechanical Engineering', NOW(), NOW()),
('demo', 'CE', 'Civil Engineering', NOW(), NOW()),
('demo', 'IT', 'Information Technology', NOW(), NOW())
ON CONFLICT (code) DO NOTHING;

-- Add branches for each department
INSERT INTO branches (tenant_key, code, name, type, duration, department_id, description, is_active, created_at, updated_at) VALUES
-- CSE Branch
('demo', 'CSE-BTECH', 'Computer Science and Engineering', 'B.Tech', 4, 
 (SELECT id FROM departments WHERE code = 'CSE'), 
 'Bachelor of Technology in Computer Science and Engineering', true, NOW(), NOW()),
 
-- ECE Branch  
('demo', 'ECE-BTECH', 'Electronics and Communication Engineering', 'B.Tech', 4,
 (SELECT id FROM departments WHERE code = 'ECE'),
 'Bachelor of Technology in Electronics and Communication Engineering', true, NOW(), NOW()),
 
-- EEE Branch
('demo', 'EEE-BTECH', 'Electrical and Electronics Engineering', 'B.Tech', 4,
 (SELECT id FROM departments WHERE code = 'EEE'),
 'Bachelor of Technology in Electrical and Electronics Engineering', true, NOW(), NOW()),
 
-- ME Branch
('demo', 'ME-BTECH', 'Mechanical Engineering', 'B.Tech', 4,
 (SELECT id FROM departments WHERE code = 'ME'),
 'Bachelor of Technology in Mechanical Engineering', true, NOW(), NOW()),
 
-- CE Branch
('demo', 'CE-BTECH', 'Civil Engineering', 'B.Tech', 4,
 (SELECT id FROM departments WHERE code = 'CE'),
 'Bachelor of Technology in Civil Engineering', true, NOW(), NOW()),
 
-- IT Branch
('demo', 'IT-BTECH', 'Information Technology', 'B.Tech', 4,
 (SELECT id FROM departments WHERE code = 'IT'),
 'Bachelor of Technology in Information Technology', true, NOW(), NOW())
ON CONFLICT (code) DO NOTHING;

-- Function to generate dummy student data
CREATE OR REPLACE FUNCTION generate_dummy_students()
RETURNS VOID AS $$
DECLARE
    branch_record RECORD;
    semester_num INTEGER;
    student_count INTEGER;
    current_student_id BIGINT;
    admission_year INTEGER := 2024;
    first_name TEXT;
    last_name TEXT;
    student_name TEXT;
    city TEXT;
    state TEXT;
    first_names TEXT[] := ARRAY['Aarav', 'Aditi', 'Arjun', 'Ananya', 'Dev', 'Diya', 'Ishaan', 'Kavya', 'Krishna', 'Mira', 'Neha', 'Priya', 'Rahul', 'Riya', 'Sahil', 'Sanvi', 'Ved', 'Zara', 'Aryan', 'Avni'];
    last_names TEXT[] := ARRAY['Sharma', 'Patel', 'Singh', 'Kumar', 'Verma', 'Gupta', 'Joshi', 'Yadav', 'Kaur', 'Reddy', 'Mishra', 'Choudhury', 'Malhotra', 'Kapoor', 'Tiwari', 'Bhatt', 'Nair', 'Menon', 'Iyer', 'Pillai'];
    cities TEXT[] := ARRAY['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Kolkata', 'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow', 'Kanpur', 'Nagpur', 'Indore', 'Thane', 'Bhopal', 'Visakhapatnam', 'Pimpri-Chinchwad', 'Patna', 'Vadodara', 'Ghaziabad'];
    states TEXT[] := ARRAY['Maharashtra', 'Delhi', 'Karnataka', 'Telangana', 'Tamil Nadu', 'West Bengal', 'Maharashtra', 'Gujarat', 'Rajasthan', 'Uttar Pradesh', 'Uttar Pradesh', 'Maharashtra', 'Madhya Pradesh', 'Maharashtra', 'Madhya Pradesh', 'Andhra Pradesh', 'Maharashtra', 'Bihar', 'Gujarat', 'Uttar Pradesh'];
BEGIN
    -- Loop through each branch
    FOR branch_record IN SELECT * FROM branches WHERE tenant_key = 'demo' AND code LIKE '%-BTECH' LOOP
        -- Loop through each semester (1-8 for B.Tech)
        FOR semester_num IN 1..8 LOOP
            -- Generate 15-25 students per semester per branch
            student_count := 15 + (random() * 10)::INTEGER;
            
            FOR i IN 1..student_count LOOP
                -- Generate unique student ID
                SELECT nextval('users_id_seq') INTO current_student_id;
                
                -- Calculate admission year based on semester
                admission_year := 2024 - (semester_num - 1) / 2;
                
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
                
                -- Insert student profile with minimal required fields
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
                    'B.Tech',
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
        END LOOP;
    END LOOP;
END;
$$ LANGUAGE plpgsql;

-- Execute the function to generate dummy students
SELECT generate_dummy_students();

-- Drop the function after use
DROP FUNCTION generate_dummy_students();

-- Add some sample courses for each branch (with proper course_outcomes field)
INSERT INTO courses (tenant_key, code, name, title, branch_id, department_id, credits, semester, description, course_type, is_active, regulation, lectures, tutorials, practicals, course_outcomes, units, textbooks, reference_books, created_at, updated_at) VALUES
-- CSE Courses
('demo', 'CSE101', 'Programming Fundamentals', 'Introduction to Programming and Problem Solving', 
 (SELECT id FROM branches WHERE code = 'CSE-BTECH'), (SELECT id FROM departments WHERE code = 'CSE'), 4, 1, 
 'Basic programming concepts using C language', 'Theory', true, 'V20', 3, 0, 0, '[]', '[]', '[]', '[]', NOW(), NOW()),
 
('demo', 'CSE102', 'Data Structures', 'Data Structures and Algorithms', 
 (SELECT id FROM branches WHERE code = 'CSE-BTECH'), (SELECT id FROM departments WHERE code = 'CSE'), 4, 2, 
 'Fundamental data structures and their implementation', 'Theory', true, 'V20', 3, 0, 0, '[]', '[]', '[]', '[]', NOW(), NOW()),
 
('demo', 'CSE201', 'Object Oriented Programming', 'Object Oriented Programming with Java', 
 (SELECT id FROM branches WHERE code = 'CSE-BTECH'), (SELECT id FROM departments WHERE code = 'CSE'), 4, 3, 
 'Object oriented programming concepts using Java', 'Theory', true, 'V20', 3, 0, 0, '[]', '[]', '[]', '[]', NOW(), NOW()),
 
-- ECE Courses
('demo', 'ECE101', 'Basic Electronics', 'Basic Electronics and Circuits', 
 (SELECT id FROM branches WHERE code = 'ECE-BTECH'), (SELECT id FROM departments WHERE code = 'ECE'), 4, 1, 
 'Fundamental electronics and circuit analysis', 'Theory', true, 'V20', 3, 0, 0, '[]', '[]', '[]', '[]', NOW(), NOW()),
 
('demo', 'ECE102', 'Digital Electronics', 'Digital Electronics and Logic Design', 
 (SELECT id FROM branches WHERE code = 'ECE-BTECH'), (SELECT id FROM departments WHERE code = 'ECE'), 4, 2, 
 'Digital logic design and boolean algebra', 'Theory', true, 'V20', 3, 0, 0, '[]', '[]', '[]', '[]', NOW(), NOW()),
 
-- EEE Courses
('demo', 'EEE101', 'Electrical Circuits', 'Electrical Circuit Analysis', 
 (SELECT id FROM branches WHERE code = 'EEE-BTECH'), (SELECT id FROM departments WHERE code = 'EEE'), 4, 1, 
 'Basic electrical circuit analysis and theorems', 'Theory', true, 'V20', 3, 0, 0, '[]', '[]', '[]', '[]', NOW(), NOW()),
 
('demo', 'EEE102', 'Electromagnetic Theory', 'Electromagnetic Field Theory', 
 (SELECT id FROM branches WHERE code = 'EEE-BTECH'), (SELECT id FROM departments WHERE code = 'EEE'), 4, 2, 
 'Electromagnetic fields and wave propagation', 'Theory', true, 'V20', 3, 0, 0, '[]', '[]', '[]', '[]', NOW(), NOW()),
 
-- ME Courses
('demo', 'ME101', 'Engineering Mechanics', 'Engineering Mechanics and Statics', 
 (SELECT id FROM branches WHERE code = 'ME-BTECH'), (SELECT id FROM departments WHERE code = 'ME'), 4, 1, 
 'Basic mechanics and statics principles', 'Theory', true, 'V20', 3, 0, 0, '[]', '[]', '[]', '[]', NOW(), NOW()),
 
('demo', 'ME102', 'Engineering Drawing', 'Engineering Drawing and Design', 
 (SELECT id FROM branches WHERE code = 'ME-BTECH'), (SELECT id FROM departments WHERE code = 'ME'), 3, 1, 
 'Technical drawing and CAD fundamentals', 'Lab', true, 'V20', 0, 0, 3, '[]', '[]', '[]', '[]', NOW(), NOW()),
 
-- CE Courses
('demo', 'CE101', 'Engineering Mathematics', 'Advanced Engineering Mathematics', 
 (SELECT id FROM branches WHERE code = 'CE-BTECH'), (SELECT id FROM departments WHERE code = 'CE'), 4, 1, 
 'Mathematical methods for engineering applications', 'Theory', true, 'V20', 3, 0, 0, '[]', '[]', '[]', '[]', NOW(), NOW()),
 
('demo', 'CE102', 'Surveying', 'Engineering Surveying', 
 (SELECT id FROM branches WHERE code = 'CE-BTECH'), (SELECT id FROM departments WHERE code = 'CE'), 3, 2, 
 'Land surveying techniques and measurements', 'Lab', true, 'V20', 0, 0, 3, '[]', '[]', '[]', '[]', NOW(), NOW()),
 
-- IT Courses
('demo', 'IT101', 'Computer Programming', 'Computer Programming and Problem Solving', 
 (SELECT id FROM branches WHERE code = 'IT-BTECH'), (SELECT id FROM departments WHERE code = 'IT'), 4, 1, 
 'Programming fundamentals for IT applications', 'Theory', true, 'V20', 3, 0, 0, '[]', '[]', '[]', '[]', NOW(), NOW()),
 
('demo', 'IT102', 'Web Technologies', 'Web Development Technologies', 
 (SELECT id FROM branches WHERE code = 'IT-BTECH'), (SELECT id FROM departments WHERE code = 'IT'), 4, 2, 
 'HTML, CSS, JavaScript and web development', 'Theory', true, 'V20', 3, 0, 0, '[]', '[]', '[]', '[]', NOW(), NOW())
ON CONFLICT (code) DO NOTHING;

-- Display summary
DO $$
DECLARE
    total_students INTEGER;
    branch_count INTEGER;
    course_count INTEGER;
BEGIN
    SELECT COUNT(*) INTO total_students FROM users WHERE id IN (SELECT user_id FROM user_roles WHERE role = 'STUDENT');
    SELECT COUNT(*) INTO branch_count FROM branches WHERE tenant_key = 'demo';
    SELECT COUNT(*) INTO course_count FROM courses WHERE tenant_key = 'demo';
    
    RAISE NOTICE 'Dummy data generation completed:';
    RAISE NOTICE 'Total students created: %', total_students;
    RAISE NOTICE 'Total branches: %', branch_count;
    RAISE NOTICE 'Total courses: %', course_count;
END $$;

