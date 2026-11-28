# Job & Internship Portal

## 1. Project Category
Web-Based Job and Internship Management Application

## 2. Project Overview
The Job & Internship Portal is a web-based application that connects job seekers with employers. It allows users to search for available jobs and internships, view job details, submit applications and track their application status. Employers can publish job openings and manage applications, while administrators manage and monitor the platform.

## 3. Problem Statement
Finding suitable jobs and internships can be difficult for students, fresh graduates and job seekers. They often need to visit multiple websites to find opportunities and manage their applications.

This project aims to provide a single platform where users can easily find opportunities, apply online and track their application progress.

## 4. Project Objectives
- Provide a platform for job and internship searching.
- Allow users to apply for available opportunities online.
- Enable employers to publish and manage job openings.
- Allow users to track their application status.
- Provide an admin dashboard to manage platform activities.
- Store information securely in a database.

## 5. Target Users
- Students
- Fresh graduates
- Job seekers
- Employers and recruiters
- Platform administrators

## 6. User Roles

### 1. Job Seeker
- Register and log in.
- View available jobs and internships.
- Search and filter opportunities.
- View job details.
- Apply for jobs.
- Track application status.

### 2. Employer
- Register and log in.
- Create job listings.
- Edit and delete their job listings.
- View received applications.
- Update application status.

### 3. Admin
- Log in to the admin dashboard.
- View and manage users.
- Manage employer accounts.
- View and manage job listings.
- Monitor platform activities.

## 7. Core Features
1. User registration and login.
2. Role-based dashboards.
3. Job and internship listings.
4. Job search and category filtering.
5. Job details.
6. Online job applications.
7. Application status tracking.
8. Employer job management.
9. Admin management dashboard.
10. Secure authentication.

## 8. Functional Requirements

Functional requirements describe what the system must do.

- The system shall allow users to register and log in.
- The system shall support different user roles.
- The system shall display available jobs and internships.
- The system shall allow job seekers to search and filter jobs.
- The system shall display complete job details.
- The system shall allow job seekers to submit applications.
- The system shall allow users to view their application status.
- The system shall allow employers to create, update and delete job listings.
- The system shall allow employers to manage received applications.
- The system shall allow administrators to manage users and job listings.
- The system shall store application information in MongoDB.

## 9. Non-Functional Requirements

Non-functional requirements describe how well the system should work.

- **Security:** User passwords must be securely hashed.
- **Performance:** Pages and data should load efficiently.
- **Usability:** The interface should be simple and user-friendly.
- **Reliability:** The application should work correctly.
- **Responsiveness:** The application should support desktop, tablet and mobile screens.
- **Maintainability:** Code should be organized and easy to update.
- **Data Integrity:** Application information should be stored accurately.

## 10. Authentication Requirements
- Users must be able to register and log in.
- Passwords must be hashed using bcrypt.
- JWT must be used for authentication.
- Protected routes must prevent unauthorized access.
- Users must only access features permitted by their roles.

## 11. Admin Functionality
The administrator will be responsible for:
- Managing registered users.
- Managing employer accounts.
- Managing job listings.
- Monitoring applications and platform activities.

## 12. Required Data
The application will store:
- User information
- Employer information
- Job and internship details
- Job applications
- Application statuses

## 13. Technology Stack
- Frontend: React.js
- Backend: Node.js and Express.js
- Database: MongoDB
- ODM: Mongoose
- Authentication: JWT and bcrypt
- API Testing: Postman
- Version Control: Git and GitHub

## 14. Project Scope
The application will provide job searching, internship searching, user authentication, employer job management, online applications, application tracking and admin functionality.