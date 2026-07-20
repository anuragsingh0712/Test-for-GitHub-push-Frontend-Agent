export type EmployeeStatus = 'Active' | 'On Leave' | 'Inactive'

export interface Employee {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  department: string
  role: string
  status: EmployeeStatus
  avatar: string
  joinDate: string
  salary: number
  attendanceRate: number
  leaveBalance: number
}

export interface Department {
  id: string
  name: string
  head: string
  employees: number
  budget: string
}

export type AttendanceStatus = 'Present' | 'Absent' | 'Remote' | 'Late'

export interface AttendanceRecord {
  id: string
  employeeId: string
  name: string
  date: string
  status: AttendanceStatus
  hours: number
}

export type LeaveStatus = 'Pending' | 'Approved' | 'Rejected' | 'Cancelled'

export interface LeaveRequest {
  id: string
  employeeId: string
  name: string
  type: string
  startDate: string
  endDate: string
  status: LeaveStatus
  reason: string
}

export interface ActivityItem {
  id: string
  message: string
  time: string
}

export interface NotificationItem {
  id: string
  title: string
  detail: string
  time: string
  status: 'Unread' | 'Read'
}

export interface UserAccount {
  id: string
  name: string
  email: string
  role: string
  status: 'Active' | 'Suspended'
}

export interface ChartPoint {
  name: string
  employees: number
  attendance: number
}

export interface DepartmentChart {
  name: string
  value: number
}
