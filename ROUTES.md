# Angular — Routes & Navigation

## How to run
cd /home/hewlett/projects/frontendX_backend_merged/frontend_runs/run_85225c52_20260721_114542/project
npm install && ng serve --port 59593
Then open http://localhost:59593

## Routes

| Route | Component file | Description |
|-------|----------------|-------------|
| / | redirects | Redirects to the main screen |
| /login | src/app/pages/login/login.component.ts | Login screen for DeskFlow users |
| /signup | src/app/pages/signup/signup.component.ts | Customer self-serve signup |
| /dashboard | src/app/pages/dashboard/dashboard.component.ts | Admin/agent dashboard metrics overview |
| /tickets | src/app/pages/tickets/tickets.component.ts | Paginated ticket list with filters |
| /tickets/create | src/app/pages/ticket-create/ticket-create.component.ts | Create a new ticket (customer) |
| /tickets/:id | src/app/pages/ticket-detail/ticket-detail.component.ts | Ticket detail, status transition, comments, attachments |
| /assignments | src/app/pages/assignments/assignments.component.ts | Agent/admin assignment queue |
| /categories | src/app/pages/categories/categories.component.ts | Admin category management |
| /users | src/app/pages/users/users.component.ts | Admin user provisioning |
| /api-docs | src/app/pages/api-docs/api-docs.component.ts | API reference cards |
| /api-docs/:id | src/app/pages/api-endpoint-detail/api-endpoint-detail.component.ts | API endpoint detail |
| /profile | src/app/pages/profile/profile.component.ts | Current user profile and owned tickets |
| ** | src/app/pages/not-found/not-found.component.ts | Not found screen |

## Navigation map
- Login -> Signup (link)
- Signup -> Dashboard (successful submit)
- Login -> Dashboard (successful submit)
- Sidebar -> Dashboard, Tickets, Create Ticket, Assignments, Categories, Users, API Docs, Profile
- Tickets -> Ticket Detail (row click)
- Tickets -> Create Ticket (button for customers)
- Create Ticket -> Ticket Detail (form submit)
- Assignments -> Ticket Detail (Open button)
- Profile -> Ticket Detail (row click)
- API Docs -> API Endpoint Detail (card click)
- Ticket Detail -> Tickets (Back button)
- Any page -> NotFound (unknown URL)

## Shared components
- src/app/components/sidebar/sidebar.component.ts — role-based navigation sidebar
- src/app/components/topbar/topbar.component.ts — header with workspace title + logout
- src/app/layout/shell/shell.component.ts — shared layout wrapper

## Design tokens
- primary: #2563EB
- surface: #FFFFFF
- muted: #E2E8F0
- accent: #14B8A6
- danger: #EF4444
- success: #22C55E
- warning: #F59E0B
- background: #F8FAFC
- text: #0F172A
