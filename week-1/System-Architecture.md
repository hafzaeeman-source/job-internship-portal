# System Architecture – Job & Internship Portal

## 1. Architecture Overview

The Job & Internship Portal will use a client-server architecture. The frontend will be developed using React.js, while the backend will use Node.js and Express.js. MongoDB will store the application data, and Mongoose will manage communication between the backend and database.

## 2. Architecture Components

### Frontend – React.js
- Displays the user interface.
- Provides registration and login forms.
- Displays jobs and internships.
- Allows users to submit applications.
- Shows application status and dashboards.

### API Layer – REST API
- Transfers data between frontend and backend.
- Uses HTTP methods such as GET, POST, PUT and DELETE.
- Sends requests and receives responses.

### Backend – Node.js and Express.js
- Handles application logic.
- Processes API requests.
- Manages users, jobs and applications.
- Handles authentication and authorization.

### Database Layer – Mongoose
- Defines database schemas and models.
- Performs database operations.
- Validates application data.

### Database – MongoDB
Stores:
- Users
- Employers
- Jobs and internships
- Applications

## 3. Data Flow

1. User interacts with the React frontend.
2. React sends an HTTP request to the REST API.
3. Express receives and processes the request.
4. Controllers execute the required application logic.
5. Mongoose communicates with MongoDB.
6. MongoDB stores or retrieves the requested information.
7. Backend sends a response to React.
8. React displays the result to the user.

## 4. Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React.js |
| API | REST API |
| Backend | Node.js |
| Framework | Express.js |
| ODM | Mongoose |
| Database | MongoDB |

## 5. Architecture Type

Client-server architecture with a REST API-based communication system.