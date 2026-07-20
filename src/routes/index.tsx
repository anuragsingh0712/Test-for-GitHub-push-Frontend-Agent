import { createBrowserRouter, Navigate } from 'react-router-dom'
import App from '../App'
import Dashboard from '../pages/Dashboard'
import Employees from '../pages/Employees'
import EmployeeDetails from '../pages/EmployeeDetails'
import AddEmployee from '../pages/AddEmployee'
import Attendance from '../pages/Attendance'
import Leaves from '../pages/Leaves'
import Reports from '../pages/Reports'
import Departments from '../pages/Departments'
import DepartmentDetails from '../pages/DepartmentDetails'
import Settings from '../pages/Settings'
import UserManagement from '../pages/UserManagement'
import CreateUser from '../pages/CreateUser'
import Login from '../pages/Login'
import ForgotPassword from '../pages/ForgotPassword'
import NotFound from '../pages/NotFound'

const router = createBrowserRouter([
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/forgot-password',
    element: <ForgotPassword />,
  },
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: 'dashboard', element: <Dashboard /> },
      { path: 'employees', element: <Employees /> },
      { path: 'employees/new', element: <AddEmployee /> },
      { path: 'employees/:id', element: <EmployeeDetails /> },
      { path: 'employees/:id/edit', element: <AddEmployee /> },
      { path: 'attendance', element: <Attendance /> },
      { path: 'leaves', element: <Leaves /> },
      { path: 'reports', element: <Reports /> },
      { path: 'departments', element: <Departments /> },
      { path: 'departments/:id', element: <DepartmentDetails /> },
      { path: 'settings', element: <Settings /> },
      { path: 'users', element: <UserManagement /> },
      { path: 'users/new', element: <CreateUser /> },
    ],
  },
  { path: '*', element: <NotFound /> },
])

export default router
