# Week 3 – Authentication and Advanced Features

## Project Name
CareerConnect – Job & Internship Portal

## Overview
In Week 3, authentication and security features were added to the CareerConnect Job & Internship Portal. The main purpose was to allow users to create accounts, log in securely, and access protected job management features.

## Objectives
- Implement user registration and login.
- Secure user passwords using password hashing.
- Implement JSON Web Token (JWT) authentication.
- Protect job management API routes.
- Connect authentication pages with the backend.
- Add logout functionality.
- Restrict access to the Post Job page for logged-out users.
- Test the main application features.

## Technologies Used
- React.js
- Node.js
- Express.js
- MongoDB
- Mongoose
- Axios
- bcryptjs
- JSON Web Token (JWT)
- JavaScript
- CSS

## Features Implemented

### 1. User Registration
Users can create a new account by providing their name, email, and password.

### 2. User Login
Registered users can log in using their email and password.

### 3. Password Security
Passwords are hashed using bcryptjs before being stored in the database.

### 4. JWT Authentication
A JSON Web Token is generated after successful registration or login.

### 5. Protected API Routes
Authentication middleware protects the following operations:
- Create a job
- Update a job
- Delete a job

### 6. Frontend Authentication
The React frontend communicates with the backend authentication APIs using Axios.

### 7. Logout Functionality
Users can log out. Their saved login token and user information are removed from localStorage.

### 8. Post Job Protection
Users must log in before accessing the Post a Job page.

## Project Structure

### Backend
- models/User.js
- controllers/authController.js
- routes/authRoutes.js
- middleware/authMiddleware.js

### Frontend
- pages/Login.jsx
- pages/Register.jsx
- pages/PostJob.jsx
- components/Navbar.jsx
- services/api.js

## Testing
Registration, login, logout, and job posting were tested locally.

## Conclusion
Week 3 improved the CareerConnect application by adding user authentication, password security, protected routes, and frontend login functionality.