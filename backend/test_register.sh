#!/bin/bash
curl -X POST http://localhost:5000/api/auth/register \
-H "Content-Type: application/json" \
-d '{
  "name": "Emmanuel Admin",
  "email": "emma@school.com",
  "password": "password123",
  "role": "admin"
}'
echo -e "\nRegistration test complete."
