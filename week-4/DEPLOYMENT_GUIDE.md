# CareerConnect – Deployment Guide

## 1. Introduction
This document describes the planned deployment process for the CareerConnect Job & Internship Portal.

## 2. GitHub Repository
The source code is maintained in GitHub.

Repository:
https://github.com/hafzaeeman-source/job-internship-portal

## 3. Backend Deployment – Render

The Node.js and Express.js backend will be deployed using Render.

### Required Configuration
- Backend root directory: `week-2/backend`
- Build command: `npm install`
- Start command: Confirm the production start script in package.json before deployment.

### Environment Variables
The following environment variables must be configured privately:

- MONGO_URI
- JWT_SECRET
- PORT (if required by the hosting platform)

## 4. Frontend Deployment – Vercel

The React frontend will be deployed using Vercel.

### Required Configuration
- Frontend root directory: `week-2/frontend`
- Build command: `npm run build`
- Output directory: `dist`

The frontend API configuration must use the deployed backend URL instead of localhost.

## 5. Database
MongoDB Atlas will be used as the cloud database.

The backend must have the correct MongoDB connection string configured privately.

## 6. Final Verification
After deployment, the following features will be tested:

- Home page
- Job listings
- Job details
- User registration
- User login
- Logout
- Protected job posting

## 7. Security
Database credentials, passwords, and JWT secrets must not be uploaded to GitHub or included in public documentation.

## Conclusion
Deployment will make CareerConnect accessible through a public website. Final testing will confirm whether the deployed frontend and backend communicate correctly.