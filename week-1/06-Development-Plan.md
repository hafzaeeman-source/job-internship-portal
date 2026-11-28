# Development Plan — Job & Internship Portal

## 1. Project Development Approach
The project will be developed in stages. Planning and design are completed first, followed by frontend/backend development, authentication, testing and deployment.

## 2. Proposed Four-Week Plan

| Week | Main Focus | Planned Work | Expected Output |
|---|---|---|---|
| Week 1 | Planning and architecture | Requirements, architecture, database, APIs, user flows, GitHub setup | Complete planning and technical design documents |
| Week 2 | Core full-stack development | React interface, Express server, MongoDB connection, models, core APIs, initial integration | Main pages, backend and at least one end-to-end feature |
| Week 3 | Authentication and testing | JWT, bcrypt, protected routes, role permissions, business logic, API and functional testing | Secure login and main workflows tested |
| Week 4 | Deployment and documentation | Fix bugs, final testing, deployment, README, screenshots and presentation | Deployed project and portfolio documentation |

## 3. Week 1 Task Breakdown
1. Confirm project title and scope.
2. Identify the problem, target users and user roles.
3. List core features and functional/non-functional requirements.
4. Draw the system architecture.
5. Design MongoDB collections and relationships.
6. Prepare the REST API endpoint list.
7. Create user flows and screen list.
8. Create the GitHub repository.
9. Prepare the README and technical decision notes.
10. Review the Week 1 submission checklist.

## 4. Suggested Workload (AUREX Guideline)
AUREX describes approximately 10 hours per week:
- Project planning/research: 1.5 hours
- Development: 5 hours
- Testing/debugging: 1.5 hours
- Documentation/GitHub: 1 hour
- Self-review: 1 hour

These are approximate guidelines; hours can be distributed flexibly.

## 5. Proposed Repository Setup
**Repository name:** `job-internship-portal`

**Repository URL:** `ADD-YOUR-GITHUB-REPOSITORY-LINK-HERE`

Suggested top-level structure:
```text
job-internship-portal/
├── frontend/
├── backend/
├── docs/
│   └── week-1/
├── .gitignore
└── README.md
```

The Week 1 planning documents can be placed inside `docs/week-1/`.

## 6. Suggested Git Commands
Run these commands in the project folder after creating the folder and initializing Git:

```bash
git init
git add .
git commit -m "Add Week 1 project planning and design"
```

After creating an empty GitHub repository, connect it using the repository URL shown by GitHub:

```bash
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

Replace `YOUR_GITHUB_REPOSITORY_URL` with your actual repository URL. Do not paste a made-up URL.

## 7. Suggested Meaningful Commit Messages
- `Add project proposal and requirements`
- `Add system architecture diagram`
- `Add MongoDB database design`
- `Add REST API plan and user flows`
- `Add Week 1 technical documentation`

## 8. Risks and Simple Mitigation
| Possible Risk | Planned Response |
|---|---|
| Project becomes too large | Build only the features listed in the first-version scope |
| Authentication is difficult | Implement and test it in small steps in Week 3 |
| File upload takes too much time | Start with a resume URL field; add file upload only if time allows |
| API integration errors | Test backend endpoints before connecting each frontend page |
| Database relationship confusion | Follow the references documented in `03-Database-Design.md` |

## 9. Completion Criteria
Week 1 planning is ready for review when:
- Project proposal is complete.
- Architecture diagram is included.
- Database collections, fields and relationships are documented.
- API endpoints are listed with methods and access roles.
- Main user flows are documented.
- Technology stack and development plan are clear.
- GitHub repository has been created and the documents are committed.
