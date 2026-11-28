# UI Screens and User Flow — Job & Internship Portal

## 1. Main Screens

### Public Screens
1. Home page — introduction and featured opportunities.
2. Jobs/Internships page — list of available opportunities.
3. Listing details page — full description and Apply action.
4. Registration page — create a job seeker or employer account.
5. Login page — sign in to an existing account.

### Job Seeker Screens
1. Job seeker dashboard.
2. My profile page.
3. Browse/search listings page.
4. Listing details and application form.
5. My applications page showing status.

### Employer Screens
1. Employer dashboard.
2. Company profile page.
3. Create listing page.
4. Manage my listings page.
5. Applications received page.
6. Application details/status management.

### Admin Screens
1. Admin dashboard.
2. Manage users page.
3. Manage listings page.

## 2. Job Seeker User Flow
```mermaid
flowchart TD
    A["Open Portal"] --> B["Register or Login"]
    B --> C["Job Seeker Dashboard"]
    C --> D["Browse Jobs/Internships"]
    D --> E["Open Listing Details"]
    E --> F["Complete Application"]
    F --> G["Submit Application"]
    G --> H["View My Applications"]
    H --> I["Track Application Status"]
```

## 3. Employer User Flow
```mermaid
flowchart TD
    A["Open Portal"] --> B["Register or Login"]
    B --> C["Employer Dashboard"]
    C --> D["Create New Listing"]
    D --> E["Publish Listing"]
    E --> F["Manage My Listings"]
    F --> G["View Received Applications"]
    G --> H["Review Applicant"]
    H --> I["Update Application Status"]
```

## 4. Admin User Flow
```mermaid
flowchart TD
    A["Admin Login"] --> B["Admin Dashboard"]
    B --> C["View Users"]
    B --> D["View Listings"]
    C --> E["Manage Account Status"]
    D --> F["Remove Inappropriate Listing"]
```

## 5. Navigation Plan
- Public navigation: Home, Jobs, Internships, Login, Register.
- Job seeker navigation: Dashboard, Browse Opportunities, My Applications, Profile, Logout.
- Employer navigation: Dashboard, Create Listing, My Listings, Applications, Company Profile, Logout.
- Admin navigation: Dashboard, Users, Listings, Logout.

## 6. Important Flow Rules
- A visitor can browse public listings without logging in.
- A user must log in before applying.
- Only job seekers can submit applications.
- Only employers can create listings.
- Employers can manage only their own listings and applications received for those listings.
- Admin-only screens and actions require admin authorization.

## 7. Basic UI Design Notes
- Keep the interface simple and readable.
- Use clear labels and validation messages on forms.
- Display listing title, type, location, work mode and deadline in listing cards.
- Show a clear empty state when no listings or applications are available.
- Make the layout responsive for mobile and desktop.
