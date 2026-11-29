# API Testing – Week 3

## Tool Used
Postman

## Backend Base URL
`http://localhost:5000/api`

## Authentication Endpoints

### 1. Register
Method: POST

URL:
`http://localhost:5000/api/auth/register`

### 2. Login
Method: POST

URL:
`http://localhost:5000/api/auth/login`

## Job Endpoints

### 3. Get All Jobs
Method: GET

URL:
`http://localhost:5000/api/jobs`

### 4. Get Job Details
Method: GET

URL:
`http://localhost:5000/api/jobs/JOB_ID`

### 5. Create Job
Method: POST

URL:
`http://localhost:5000/api/jobs`

Authentication: Bearer Token Required

### 6. Update Job
Method: PUT

URL:
`http://localhost:5000/api/jobs/JOB_ID`

Authentication: Bearer Token Required

### 7. Delete Job
Method: DELETE

URL:
`http://localhost:5000/api/jobs/JOB_ID`

Authentication: Bearer Token Required

## Expected Results
- Public GET requests should work without login.
- Protected job management requests should require a valid token.
- Requests without a valid token should return HTTP 401.