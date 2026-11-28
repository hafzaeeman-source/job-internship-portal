# API Plan

Use one row for each endpoint. Adjust these examples to your chosen project's requirements.

| Method | Endpoint | Purpose | Authentication required? |
|---|---|---|---|
| POST | /api/auth/register | Register user | No |
| POST | /api/auth/login | Log in | No |
| GET | /api/[resource] | Get records | Depends |
| GET | /api/[resource]/:id | Get one record | Depends |
| POST | /api/[resource] | Create record | Depends |
| PUT/PATCH | /api/[resource]/:id | Update record | Depends |
| DELETE | /api/[resource]/:id | Delete record | Depends |

## Response and error conventions
[Describe expected success and error response formats.]
