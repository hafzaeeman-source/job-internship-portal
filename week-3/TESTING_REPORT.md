# Week 3 – Testing Report

## Project Name
CareerConnect – Job & Internship Portal

## Testing Environment
- Frontend: React + Vite
- Backend: Node.js + Express.js
- Database: MongoDB Atlas
- Browser: Google Chrome

## Test Cases

| Test ID | Test Case | Expected Result | Status |
|---|---|---|---|
| TC-01 | Register a new user | Account created successfully | Passed |
| TC-02 | Login with registered account | User logged in successfully | Passed |
| TC-03 | Check navbar after login | User name and Logout visible | Passed |
| TC-04 | Post a job after login | Job posted successfully | Passed |
| TC-05 | Logout from account | User logged out successfully | Passed |
| TC-06 | Open Post Job without login | Redirected to Login page | Passed |

## Testing Results
The main authentication and job posting features were tested locally. The application performed as expected during these tests.

## Conclusion
Week 3 testing confirmed that registration, login, logout, and protected job posting work in the local application.

Additional API-level tests should be recorded separately if performed using Postman.