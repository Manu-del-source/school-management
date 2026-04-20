#!/bin/bash
curl -X POST http://localhost:5000/api/auth/register \
     -H "Content-Type: application/json" \
     -d '{
       "name": "Student Test",
       "email": "student@school.com",
       "password": "password123",
       "role": "student",
       "admissionNumber": "STU-999"
     }'
echo -e "\nStudent registration complete."