#!/bin/bash

echo "Starting comprehensive student data generation..."

# Run the SQL script
docker exec -i infra-db-1 psql -U collexus -d collexus < backend/add_all_branches_and_students.sql

echo "Student data generation completed!"
echo "Check the database for the generated data."

