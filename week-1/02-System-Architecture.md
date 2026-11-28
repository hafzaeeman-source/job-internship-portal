# System Architecture — Job & Internship Portal

## 1. Architecture Overview
The project will use a client-server architecture. The React frontend will display pages and collect user input. It will communicate with the backend through REST API requests. The Express backend will process requests, apply business rules and use Mongoose models to read or write data in MongoDB.

## 2. Main Components

### React Frontend
Responsible for:
- Displaying pages, forms and dashboards.
- Handling navigation.
- Collecting user input.
- Sending requests to backend APIs.
- Showing loading, success and error messages.

### REST API Layer
The frontend and backend will communicate through HTTP requests using methods such as GET, POST, PUT/PATCH and DELETE. Data will normally be exchanged as JSON.

### Node.js and Express.js Backend
Responsible for:
- Defining API routes.
- Validating incoming data.
- Applying project business rules.
- Checking authentication and user permissions.
- Returning responses and error messages.

### Mongoose Models
Mongoose schemas will define the structure and validation rules for MongoDB documents. Models will be used by the backend to perform database operations.

### MongoDB Database
MongoDB will store users, job listings and applications. References between documents will connect related records.

## 3. Architecture Diagram
See the editable diagram in `diagrams/architecture.mmd`.

```mermaid
flowchart TD
    U["Job Seeker / Employer / Admin"] --> F["React.js Frontend"]
    F -->|"HTTP Request / JSON"| R["REST API"]
    R --> E["Node.js + Express.js"]
    E --> C["Routes, Middleware and Controllers"]
    C --> M["Mongoose Models"]
    M --> D[("MongoDB Database")]
    D --> M
    M --> C
    C --> E
    E -->|"HTTP Response / JSON"| R
    R --> F
    F --> U
```

## 4. Example Data Flow: Applying for a Job
1. The job seeker opens a listing and fills in the application form.
2. React sends a POST request to `/api/applications`.
3. Express receives the request through the application route.
4. Authentication middleware checks the user's token.
5. The controller validates the application and checks that the listing is open.
6. The Mongoose Application model saves the application in MongoDB.
7. The backend sends a success or error response.
8. React displays the result to the job seeker.

## 5. Separation of Responsibilities
- Frontend: presentation and user interaction.
- Backend: business rules, validation, authentication and permissions.
- Database: persistent storage of application data.
- API: communication contract between frontend and backend.

## 6. Proposed Project Structure
```text
job-internship-portal/
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── context/
│       ├── services/
│       └── App.jsx
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
├── docs/
├── .gitignore
└── README.md
```

This is a planned structure. Folders will be created during development and may be adjusted when implementation begins.

## 7. Technology Flow
React.js → REST API → Express.js → Mongoose → MongoDB

## 8. Security Considerations
- Passwords will be stored as bcrypt hashes, not plain text.
- JWT secrets and database credentials will be stored in environment variables.
- `.env` files must not be committed to GitHub.
- Backend APIs will validate incoming data.
- Protected operations will verify the user's identity and role.
