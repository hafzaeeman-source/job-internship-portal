# Technical Decisions — Job & Internship Portal

This document explains the main technical choices planned for the project.

## 1. Why MERN Stack?
The project will use MongoDB, Express.js, React.js and Node.js. These technologies allow JavaScript to be used across the frontend and backend and are suitable for building a full-stack web application.

## 2. Why React.js?
React.js will be used to build the user interface. It supports reusable components, which will help keep pages such as listing cards, forms, navigation bars and dashboards organized.

## 3. Why Node.js and Express.js?
Node.js will run the backend JavaScript code. Express.js will help define REST API routes and handle requests from the React frontend.

## 4. Why MongoDB?
The portal stores different kinds of information, including user profiles, listings and applications. MongoDB stores this information as documents and supports references between related records.

## 5. Why Mongoose?
Mongoose will define schemas, data types and validation rules for MongoDB documents. It also provides models that the backend can use for database operations.

## 6. Why REST APIs?
REST APIs provide a clear way for the frontend and backend to communicate. HTTP methods such as GET, POST, PUT/PATCH and DELETE represent common read, create, update and delete operations.

## 7. Why JWT and bcrypt?
JWT is planned for verifying authenticated requests. bcrypt is planned for hashing passwords before they are stored. These will be implemented during the authentication milestone.

## 8. Why Git and GitHub?
Git will track changes to the project. GitHub will host the repository and provide a visible history of meaningful commits for review.

## 9. Why Three Main Collections?
The initial database uses `users`, `jobs` and `applications`. User roles are stored in the users collection. Job documents refer to the employer, and application documents refer to both the applicant and the job. This is a simple structure for the first version.

## 10. Scope Decisions
The first version focuses on the main job-seeking and employer workflows. Features such as payment, chat, video interviews and AI matching are excluded to keep the project achievable within the internship timeline.
