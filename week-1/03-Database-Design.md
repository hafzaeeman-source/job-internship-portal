# Database Design — Job & Internship Portal

## 1. Database Overview
The project will use MongoDB, a NoSQL document database. Data will be stored in collections. Each record in a collection is called a document.

The initial design uses three main collections:
1. `users`
2. `jobs`
3. `applications`

The role field in the `users` collection distinguishes job seekers, employers and admins. This avoids creating separate login collections for each role.

## 2. Collection: Users
Stores account and basic profile information for all roles.

| Field | Data type | Required? | Description |
|---|---|---:|---|
| `_id` | ObjectId | Yes (automatic) | Unique user ID |
| `name` | String | Yes | Full name |
| `email` | String | Yes | Login email; unique |
| `password` | String | Yes | bcrypt password hash |
| `role` | String/Enum | Yes | `jobSeeker`, `employer` or `admin` |
| `phone` | String | No | Contact number |
| `location` | String | No | City or location |
| `skills` | Array of Strings | No | Skills for a job seeker |
| `education` | String | No | Education details |
| `resumeUrl` | String | No | Optional resume file URL |
| `companyName` | String | No | Employer's company name |
| `companyDescription` | String | No | Employer/company description |
| `companyWebsite` | String | No | Employer website |
| `isActive` | Boolean | Yes | Whether account is active; default true |
| `createdAt` | Date | Yes | Creation date |
| `updatedAt` | Date | Yes | Last update date |

**Notes:**
- `email` must be unique.
- `password` stores a hash, never the original password.
- `skills` and `education` are mainly used by job seeker accounts.
- Company fields are mainly used by employer accounts.
- The admin role is assigned securely, not selected through public registration.

## 3. Collection: Jobs
Stores job and internship listings created by employers.

| Field | Data type | Required? | Description |
|---|---|---:|---|
| `_id` | ObjectId | Yes (automatic) | Unique listing ID |
| `title` | String | Yes | Job/internship title |
| `description` | String | Yes | Opportunity details |
| `type` | String/Enum | Yes | `job` or `internship` |
| `category` | String | No | Field/category |
| `location` | String | Yes | City or `Remote` |
| `workMode` | String/Enum | Yes | `onsite`, `hybrid` or `remote` |
| `requirements` | Array of Strings | No | Required skills/qualifications |
| `salary` | String | No | Salary or stipend information |
| `deadline` | Date | No | Last date to apply |
| `status` | String/Enum | Yes | `open`, `closed` or `draft` |
| `employer` | ObjectId reference | Yes | Reference to `users._id` |
| `createdAt` | Date | Yes | Creation date |
| `updatedAt` | Date | Yes | Last update date |

**Rule:** An employer can edit or delete only listings created by their own account.

## 4. Collection: Applications
Stores applications submitted by job seekers.

| Field | Data type | Required? | Description |
|---|---|---:|---|
| `_id` | ObjectId | Yes (automatic) | Unique application ID |
| `job` | ObjectId reference | Yes | Reference to `jobs._id` |
| `applicant` | ObjectId reference | Yes | Reference to `users._id` |
| `coverLetter` | String | No | Applicant's message |
| `resumeUrl` | String | No | Resume URL if supplied |
| `status` | String/Enum | Yes | `submitted`, `reviewing`, `shortlisted`, `rejected` or `accepted` |
| `appliedAt` | Date | Yes | Submission date |

**Rules:**
- Only a job seeker can submit an application.
- An application must refer to an existing job and user.
- A job seeker should not apply twice to the same listing.
- Employers can view applications only for their own listings.

## 5. Relationships
- One employer (a user with role `employer`) can create many job listings.
- One job seeker (a user with role `jobSeeker`) can submit many applications.
- One job listing can receive many applications.
- Each application belongs to one job listing and one applicant.

## 6. Relationship Diagram
See `diagrams/database-relationship.mmd` for the editable diagram.

```mermaid
erDiagram
    USERS ||--o{ JOBS : creates
    USERS ||--o{ APPLICATIONS : submits
    JOBS ||--o{ APPLICATIONS : receives

    USERS {
        ObjectId _id PK
        string name
        string email UK
        string password
        string role
    }
    JOBS {
        ObjectId _id PK
        string title
        string type
        string location
        string status
        ObjectId employer FK
    }
    APPLICATIONS {
        ObjectId _id PK
        ObjectId job FK
        ObjectId applicant FK
        string status
        date appliedAt
    }
```

## 7. Basic Indexes
- `users.email`: unique index to prevent duplicate accounts with the same email.
- `jobs.status`: helps retrieve open listings.
- `jobs.type`: helps filter jobs versus internships.
- `jobs.location`: helps filter by location.
- `applications.applicant`: helps show a job seeker's applications.
- `applications.job`: helps employers find applications for a listing.
- Compound unique index on `applications.job` + `applications.applicant`: prevents duplicate applications to the same listing.

Indexes will be created in Mongoose schema definitions during backend implementation.

## 8. Validation Rules
- Name and email cannot be empty.
- Email must have a valid format and be unique.
- Password must meet the project's minimum length rule before hashing.
- Role must be one of the allowed values.
- Job title, description, type and location are required.
- Job type must be `job` or `internship`.
- Work mode must be `onsite`, `hybrid` or `remote`.
- Application job and applicant references must be valid.
- Application status must be one of the allowed values.

## 9. Design Decisions
- A single `users` collection is used for all roles because all users need account credentials.
- Employer listings reference the employer's user document through `employer`.
- Applications use references rather than copying full user and job documents. This reduces duplicated data.
- Resume files are represented by a URL in the database. Actual file upload/storage will be decided during implementation.

## 10. Scope Note
This is the proposed Week 1 database design. The actual Mongoose schemas may be refined during Week 2 after implementation begins.
