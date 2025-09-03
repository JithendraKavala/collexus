-- V8: Add admissions officer user for testing
-- This migration adds a default admissions officer user for development/testing
-- Insert admissions officer user
INSERT INTO users (
        tenant_key,
        name,
        email,
        password,
        status,
        phone,
        created_at,
        updated_at
    )
VALUES (
        'demo',
        'Admissions Officer',
        'registrar@demo.edu',
        '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVEFDa',
        -- password: Admin@123
        'ACTIVE',
        '9876543210',
        now(),
        now()
    ) ON CONFLICT (email) DO NOTHING;
-- Get the user ID for the admissions officer
DO $$
DECLARE officer_user_id BIGINT;
BEGIN
SELECT id INTO officer_user_id
FROM users
WHERE email = 'registrar@demo.edu';
IF officer_user_id IS NOT NULL THEN -- Insert the ADMISSIONS_OFFICER role
INSERT INTO user_roles (user_id, role)
VALUES (officer_user_id, 'ADMISSIONS_OFFICER') ON CONFLICT (user_id, role) DO NOTHING;
END IF;
END $$;
-- Also add an admin user if it doesn't exist
INSERT INTO users (
        tenant_key,
        name,
        email,
        password,
        status,
        phone,
        created_at,
        updated_at
    )
VALUES (
        'demo',
        'Admin User',
        'admin@demo.edu',
        '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVEFDa',
        -- password: Admin@123
        'ACTIVE',
        '9876543211',
        now(),
        now()
    ) ON CONFLICT (email) DO NOTHING;
-- Get the admin user ID
DO $$
DECLARE admin_user_id BIGINT;
BEGIN
SELECT id INTO admin_user_id
FROM users
WHERE email = 'admin@demo.edu';
IF admin_user_id IS NOT NULL THEN -- Insert the ADMIN role
INSERT INTO user_roles (user_id, role)
VALUES (admin_user_id, 'ADMIN') ON CONFLICT (user_id, role) DO NOTHING;
END IF;
END $$;