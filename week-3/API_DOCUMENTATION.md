# CareerConnect – API Documentation

## Introduction
This document describes the main API endpoints used in the CareerConnect Job & Internship Portal.

**Local Backend URL:** `http://localhost:5000`

**API Base URL:** `http://localhost:5000/api`

## 1. Authentication APIs

### Register User
- Method: POST
- Endpoint: `/api/auth/register`
- Access: Public

Purpose: Creates a new user account.

Example request:

```json
{
  "name": "Demo User",
  "email": "demo@example.com",
  "password": "sample123"
}
```

### Login User
- Method: POST
- Endpoint: `/api/auth/login`
- Access: Public

Purpose: Authenticates an existing user and returns a JWT token.

Example request:

```json
{
  "email": "demo@example.com",
  "password": "sample123"
}
```

## 2. Job APIs

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | /api/jobs | Public | Get all jobs |
| GET | /api/jobs/:id | Public | Get job details |
| POST | /api/jobs | Protected | Create a job |
| PUT | /api/jobs/:id | Protected | Update a job |
| DELETE | /api/jobs/:id | Protected | Delete a job |

## 3. Authentication Header

Protected API requests require a valid JWT token.

Header:

`Authorization: Bearer YOUR_TOKEN`

## 4. Common HTTP Status Codes

- 200 – Request successful.
- 201 – Resource created.
- 400 – Invalid request.
- 401 – Authentication required or invalid token.
- 404 – Resource not found.
- 500 – Internal server error.

## Conclusion
These APIs allow the frontend to communicate with the backend and provide authentication and job management functionality.