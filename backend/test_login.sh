#!/bin/bash
curl -X POST http://localhost:5000/api/auth/login \
     -H "Content-Type: application/json" \
     -d '{"email":"emma@school.com", "password":"password123"}'
echo -e "\nLogin test complete."