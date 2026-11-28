# REST API Plan — Job & Internship Portal

## 1. API Overview
The frontend will communicate with the backend through REST APIs. The base path will be:

`/api`

Requests and responses will use JSON unless a future file-upload feature requires another format.

## 2. HTTP Methods
| Method | Meaning | Typical use |
|---|---|---|
| GET | Read data | View listings or profile |
| POST | Create data | Register, login, create listing, apply |
| PUT/PATCH | Update data | Edit profile, update listing/status |
| DELETE | Remove data | Delete own listing |

## 3. Authentication APIs
| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register a job seeker or employer |
| POST | `/api/auth/login` | Public | Log in and receive a token |
| GET | `/api/auth/me` | Logged-in user | Get current user's account details |

## 4. User/Profile APIs
| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/api/users/me` | Logged-in user | View own profile |
| PUT | `/api/users/me` | Logged-in user | Update own profile |

## 5. Job Listing APIs
| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/api/jobs` | Public | Get open listings; support search/filter query parameters |
| GET | `/api/jobs/:id` | Public | Get one listing's details |
| POST | `/api/jobs` | Employer | Create a listing |
| PUT | `/api/jobs/:id` | Listing owner | Update own listing |
| PATCH | `/api/jobs/:id/status` | Listing owner | Close or reopen own listing |
| DELETE | `/api/jobs/:id` | Listing owner | Delete own listing |
| GET | `/api/jobs/my/listings` | Employer | View own listings |

Possible query parameters for `GET /api/jobs`:
- `search`: keyword in title/description.
- `type`: `job` or `internship`.
- `location`: location keyword.
- `workMode`: `onsite`, `hybrid` or `remote`.
- `page`: page number.
- `limit`: number of results per page.

## 6. Application APIs
| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/applications` | Job seeker | Apply to a listing |
| GET | `/api/applications/my` | Job seeker | View own applications |
| GET | `/api/jobs/:jobId/applications` | Employer who owns listing | View applications for own listing |
| PATCH | `/api/applications/:id/status` | Employer who owns related listing | Update application status |

## 7. Admin APIs
| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/api/admin/users` | Admin | View users |
| PATCH | `/api/admin/users/:id/status` | Admin | Activate/deactivate a user |
| GET | `/api/admin/jobs` | Admin | View all listings |
| DELETE | `/api/admin/jobs/:id` | Admin | Remove an inappropriate listing |

## 8. Example Request and Response

### Create a job listing
**Request**

`POST /api/jobs`

```json
{
  "title": "Frontend Developer Intern",
  "description": "Assist with building responsive web pages.",
  "type": "internship",
  "location": "Remote",
  "workMode": "remote",
  "requirements": ["HTML", "CSS", "JavaScript"],
  "status": "open"
}
```

**Example success response**

```json
{
  "success": true,
  "message": "Listing created successfully",
  "data": {
    "_id": "exampleJobId",
    "title": "Frontend Developer Intern",
    "type": "internship",
    "status": "open"
  }
}
```

The ID above is only an example placeholder, not a real database ID.

## 9. Common HTTP Status Codes
| Code | Meaning |
|---|---|
| 200 | Request successful |
| 201 | New resource created |
| 400 | Invalid input |
| 401 | Login/token required or invalid |
| 403 | User does not have permission |
| 404 | Requested record not found |
| 409 | Conflict, such as duplicate email/application |
| 500 | Unexpected server error |

## 10. API Security and Validation
- Validate required fields on the backend.
- Hash passwords before saving.
- Do not return password hashes in API responses.
- Verify JWT for protected routes.
- Check user role and ownership before modifying records.
- Return useful error messages and appropriate status codes.

## 11. Implementation Note
This is the planned API list for Week 1. Endpoints will be implemented and tested in later weeks. Some endpoint details may be adjusted when coding begins.
