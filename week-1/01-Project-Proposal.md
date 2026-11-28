# Project Proposal — Job & Internship Portal

## 1. Project Title
**Job & Internship Portal**

## 2. Project Overview
The Job & Internship Portal is a web-based application that connects people looking for jobs or internships with employers who want to publish opportunities. Job seekers can create an account, complete a profile, search and view available opportunities, and submit applications. Employers can create an account, publish listings and review applications. An administrator can manage users and monitor the platform.

The project will be developed using the MERN stack: MongoDB, Express.js, React.js and Node.js.

## 3. Problem Statement
Job and internship information is often shared across different websites, social media pages and groups. Applicants may find it difficult to locate relevant opportunities and keep track of their applications. Employers may also find it difficult to receive and organize applications.

This project aims to provide one organized platform where job seekers can find opportunities and employers can manage listings and applications.

## 4. Project Objectives
1. Provide a central platform for job and internship opportunities.
2. Allow job seekers to register and maintain a profile.
3. Allow users to browse and search job/internship listings.
4. Allow job seekers to apply for suitable opportunities.
5. Allow employers to create, update and manage their listings.
6. Allow employers to view applications received for their listings.
7. Provide an admin role for basic platform management.
8. Store and manage application data in MongoDB.
9. Build the frontend and backend as separate parts connected through REST APIs.

## 5. Target Users
- Students and fresh graduates looking for internships or entry-level jobs.
- Job seekers looking for employment opportunities.
- Companies and employers looking for candidates.
- Platform administrator responsible for basic management.

## 6. User Roles

### 6.1 Job Seeker
- Register and log in.
- Create and update a personal profile.
- Browse and search listings.
- View listing details.
- Apply to a listing.
- View their submitted applications and application statuses.

### 6.2 Employer
- Register and log in as an employer.
- Create and update an employer/company profile.
- Create job and internship listings.
- View listings created by their account.
- Edit, close or delete their own listings.
- View applications received for their listings.
- Update an application's status.

### 6.3 Admin
- Log in to the admin area.
- View users and listings.
- Manage inappropriate or invalid listings.
- Disable or remove accounts when necessary.
- Monitor basic platform activity.

**Role rule:** A user account has one role in the initial version: `jobSeeker`, `employer` or `admin`. Admin accounts will be created/assigned securely and will not be available through normal public registration.

## 7. Core Features
1. User registration and login.
2. Role-based access for job seekers, employers and admins.
3. Job seeker profile management.
4. Employer/company profile management.
5. Job and internship listing creation and management.
6. Listing search and filtering.
7. Listing detail page.
8. Online application submission.
9. Applicant dashboard showing submitted applications.
10. Employer dashboard showing received applications.
11. Application status management.
12. Basic admin management.

## 8. Functional Requirements
- FR-01: The system shall allow a new job seeker to register.
- FR-02: The system shall allow a new employer to register.
- FR-03: The system shall allow registered users to log in.
- FR-04: The system shall identify the user's role after login.
- FR-05: A job seeker shall be able to create and update their profile.
- FR-06: A job seeker shall be able to view available listings.
- FR-07: A job seeker shall be able to search listings by keyword and filter them by type or location.
- FR-08: A job seeker shall be able to submit an application to an open listing.
- FR-09: A job seeker shall be able to view their own applications.
- FR-10: An employer shall be able to create a listing.
- FR-11: An employer shall be able to edit, close and delete their own listings.
- FR-12: An employer shall be able to view applications for their own listings.
- FR-13: An employer shall be able to update an application status.
- FR-14: An admin shall be able to view and manage users and listings.
- FR-15: The system shall validate required input and show useful error messages.

## 9. Non-Functional Requirements
- Usability: Pages and forms should be understandable and easy to use.
- Responsiveness: The interface should work on desktop, tablet and mobile screens.
- Security: Passwords must be hashed; protected APIs must verify authentication and permissions.
- Performance: Common pages and listing searches should respond within a reasonable time for a small project.
- Reliability: The system should show clear errors rather than silently failing.
- Maintainability: Frontend components, backend routes, controllers and models should be organized.
- Data integrity: Applications must reference valid users and listings.
- Compatibility: The application should work in modern browsers.

## 10. Authentication and Authorization Requirements
Authentication means confirming who the user is. Authorization means checking what that user is allowed to do.

Planned approach:
- Registration and login forms on the React frontend.
- Password hashing with bcrypt on the backend.
- JWT token generation after successful login.
- Authentication middleware to verify tokens.
- Role-checking middleware for employer/admin-only operations.
- Protected frontend pages based on login state and role.

These features are planned for implementation in Week 3, not completed in Week 1.

## 11. Admin Functionality
The admin area will provide basic management:
- View registered users.
- View published listings.
- Remove or disable inappropriate listings.
- Disable accounts when required.
- Review basic platform activity.

The first version will keep admin functionality limited so the project remains achievable.

## 12. Main Data Required
- User: name, email, password hash, role and account details.
- Job Seeker Profile: contact details, education, skills and resume link (optional).
- Employer Profile: company name, description, website and contact information.
- Job Listing: title, description, type, location, requirements, deadline and employer reference.
- Application: applicant reference, listing reference, cover letter/resume details and status.

## 13. Proposed Technology Stack
| Layer | Technology | Purpose |
|---|---|---|
| Frontend | React.js | User interface |
| Frontend routing | React Router | Navigation between pages |
| API communication | Fetch or Axios | Send requests to backend |
| Backend | Node.js | JavaScript runtime |
| Backend framework | Express.js | REST API and server routes |
| Database | MongoDB | Store application data |
| ODM | Mongoose | Define schemas and interact with MongoDB |
| Authentication | JWT and bcrypt | Planned login and password security |
| Version control | Git and GitHub | Track and share project code |

## 14. Project Scope

### Included in the first version
- Three user roles.
- Registration and login.
- Job seeker and employer profiles.
- Job/internship listing management.
- Search and filtering.
- Application submission and status tracking.
- Basic admin management.

### Not included in the first version
- Online payments.
- Video interviews.
- Real-time chat.
- AI-based candidate matching.
- Mobile application.
- Complex analytics and recommendation engine.

These items may be considered as future improvements if time permits.

## 15. Success Criteria
The project will be considered successful when:
- A job seeker can register, view listings and apply.
- An employer can publish a listing and review applications.
- Application data is stored with correct user and listing references.
- Users can only access actions allowed for their roles.
- The application is tested, documented and deployed by the end of Month 3.
