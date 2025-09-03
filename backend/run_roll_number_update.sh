#!/bin/bash

echo "Starting roll number update and login setup..."
echo "This will update all students with the new roll number pattern: YYA81ABBCC"
echo "And enable login with default password: student123"
echo ""

# Execute the roll number update script
docker exec -i infra-db-1 psql -U collexus -d collexus < backend/update_roll_numbers_and_login.sql

echo ""
echo "Roll number update and login setup completed!"
echo ""
echo "Roll Number Pattern: YYA81ABBCC (10 characters)"
echo "- YY: Last two digits of year (e.g., 24 for 2024)"
echo "- A81A: Fixed prefix"
echo "- BB: Branch code (01-14)"
echo "- CC: Student position (01-99, then A1, A2, etc.)"
echo ""
echo "Default password for all students: student123"
echo ""
echo "Students can now login using their roll number and the default password."
