# Sample Project: Employee Management Portal (EMS) — Routes & Navigation

## How to run
cd /home/ryzen/frontend_generator_backend/frontend_runs/run_744a035a_20260720_172556/project
npm install && npm run dev
Then open http://localhost:60159

## Routes

| Route | Page file | Description |
|-------|-----------|-------------|
| / | redirects | Redirects to the main screen |
| /login | src/pages/Login.tsx | Login screen |
| /forgot-password | src/pages/ForgotPassword.tsx | Password recovery screen |
| /dashboard | src/pages/Dashboard.tsx | HR dashboard with KPIs and charts |
| /employees | src/pages/Employees.tsx | Employee list with filters and actions |
| /employees/new | src/pages/AddEmployee.tsx | Add employee form |
| /employees/:id | src/pages/EmployeeDetails.tsx | Employee details view |
| /employees/:id/edit | src/pages/AddEmployee.tsx | Edit employee form |
| /attendance | src/pages/Attendance.tsx | Attendance calendar and logs |
| /leaves | src/pages/Leaves.tsx | Leave management tabs |
| /reports | src/pages/Reports.tsx | HR reports and exports |
| /departments | src/pages/Departments.tsx | Department cards and budget overview |
| /departments/:id | src/pages/DepartmentDetails.tsx | Department detail view |
| /settings | src/pages/Settings.tsx | Profile, notifications, and preferences |
| /users | src/pages/UserManagement.tsx | User management table |
| /users/new | src/pages/CreateUser.tsx | Create user form |
| * | src/pages/NotFound.tsx | 404 not found page |

## Navigation map
- Login -> Dashboard (submit form)
- Login -> Forgot Password (link)
- Forgot Password -> Login (back button)
- Dashboard -> Employees (sidebar link)
- Dashboard -> Attendance (button)
- Dashboard -> Reports (button)
- Dashboard -> Add Employee (button)
- Employees -> Employee Details (name or view action)
- Employees -> Edit Employee (edit action)
- Employees -> Add Employee (button)
- Employee Details -> Edit Employee (button)
- Employee Details -> Reports (download PDF)
- Employee Details -> Employees (back button)
- Add/Edit Employee -> Employees (save/cancel)
- Departments -> Department Details (manage button)
- Department Details -> Employees (view employees)
- Settings -> User Management (sidebar link)
- User Management -> Create User (button)
- Create User -> User Management (save/back)
- Sidebar links -> Dashboard/Employees/Attendance/Leaves/Reports/Departments/Settings/User Management/Logout
- Logout -> Login (sidebar link)
- Any page -> NotFound (unknown URL)

## Shared components
- src/components/Sidebar.tsx: Left navigation with NavLink active states
- src/components/TopBar.tsx: Sticky top navigation with search and notifications
- src/components/Breadcrumbs.tsx: Breadcrumb trail for current route
- src/components/StatCard.tsx: KPI card used on the dashboard
- src/components/TablePagination.tsx: Table pagination controls
- src/components/Modal.tsx: Reusable modal dialog
- src/components/EmptyState.tsx: Empty state display

## Design tokens
- primary: #2563EB
- accent: #14B8A6
- success: #16A34A
- warning: #F59E0B
- danger: #DC2626
- background: #F8FAFC
- surface: #FFFFFF
- border: #E5E7EB
- muted: #94A3B8
- foreground: #0F172A
