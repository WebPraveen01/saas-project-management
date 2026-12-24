# Architecture – Project Management Platform

## 1. Overview

A multi-tenant SaaS project management application inspired by Jira. It allows teams to manage workspaces, projects, Kanban boards, issues and team collaboration.

**Tech Stack:** React.js, Node.js, Express.js, PostgreSQL, Prisma ORM, JWT.

## 2. Architecture Diagram

```mermaid
flowchart TD
    A[User] --> B[React Frontend - Vercel]
    B -->|REST API / Axios| C[Express Backend - Render]
    C --> D[JWT Authentication & RBAC]
    D --> E[Prisma ORM]
    E --> F[(PostgreSQL - Render)]
```

## 3. Data Model

Main entities and relationships:

- **User:** Stores account information.
- **Workspace:** Contains team members and projects.
- **WorkspaceMember:** Connects users to workspaces with OWNER, ADMIN or MEMBER roles.
- **Project:** Belongs to a workspace.
- **Board:** Belongs to a project.
- **Issue:** Belongs to a board and can be assigned to a user.
- **Comment:** Stores issue discussions.
- **ActivityLog:** Tracks important issue changes.

**Relationship flow:**

`User → Workspace → Project → Board → Issue → Comments / Activity Logs`

## 4. Technical Trade-offs

| Technology / Decision | Reason | Trade-off |
|---|---|---|
| React + Vite | Component-based UI and fast development | Client-side state management |
| Node.js + Express | Lightweight REST API development | Requires organized backend structure |
| PostgreSQL + Prisma | Relational data and easier database operations | Complex queries may require raw SQL |
| JWT | Stateless API authentication | Token expiration and storage need careful handling |
| Vercel + Render | Separate frontend and backend deployment | Requires CORS and environment configuration |
| Shared database with workspaces | Supports multiple teams in one application | Requires strict workspace-level access checks |

## 5. Future Improvements

- More granular role permissions.
- Automated testing.
- Notifications and file attachments.
- Improved security and performance monitoring.
- Subscription and billing integration.