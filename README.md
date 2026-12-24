# SaaS Project Management Platform

A full-stack, multi-tenant project management application inspired by Jira. It helps teams manage workspaces, projects, Kanban boards, issues and collaboration.

## Tech Stack
- React.js, Vite, CSS
- Node.js, Express.js
- PostgreSQL, Prisma ORM
- JWT, bcryptjs
- Vercel, Render

## Features
- User registration and login.
- Workspace and project management.
- Role-based access (OWNER, ADMIN, MEMBER).
- Kanban boards and issue tracking.
- Issue assignment and priority management.
- Comments and activity tracking.

## Live Demo
- Frontend: https://saas-project-management-gamma.vercel.app/
- Backend: https://saas-project-management-db.onrender.com/

## Local Setup

**Backend**
```bash
cd backend
npm install
npm run dev
```

**Frontend**
```bash
cd frontend
npm install
npm run dev
```

Configure the required environment variables using `.env.example` files before starting the application.

## Environment Variables

Backend: `DATABASE_URL`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `FRONTEND_URL`

Frontend: `VITE_API_URL`

Never commit actual secrets or `.env` files.

## Test Accounts
Add dedicated demo accounts for OWNER, ADMIN and MEMBER roles. Never publish personal credentials.

## Feature Status
- Authentication, workspaces and projects: Implemented
- Kanban, issues and assignments: Implemented
- Comments and activity tracking: Implemented
- Deployment: Completed
- Automated testing and notifications: Planned

## AI Usage
AI tools assisted with learning, debugging, code review and deployment troubleshooting.

## Architecture
See [ARCHITECTURE.md](./ARCHITECTURE.md) for the architecture diagram, data model and technical trade-offs.