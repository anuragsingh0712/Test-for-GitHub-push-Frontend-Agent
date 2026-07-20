import { useNavigate, useParams } from 'react-router-dom'
import { employees } from '../data/mockData'
import Breadcrumbs from '../components/Breadcrumbs'
import { Download, Pencil } from 'lucide-react'

const EmployeeDetails = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const employee = employees.find((item) => item.id === id) || employees[0]

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-h2 font-bold text-foreground">Employee Details</h1>
          <Breadcrumbs />
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => navigate(`/employees/${employee.id}/edit`)}
            className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white"
          >
            <Pencil size={16} />
            Edit
          </button>
          <button
            onClick={() => navigate(-1)}
            className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground"
          >
            Back
          </button>
          <button
            onClick={() => navigate('/reports')}
            className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground"
          >
            <Download size={16} />
            Download PDF
          </button>
        </div>
      </div>

      <div className="rounded-lg border border-border bg-surface p-6 shadow-card">
        <div className="flex flex-wrap items-center gap-6">
          <img src={employee.avatar} alt={employee.firstName} className="h-20 w-20 rounded-full" />
          <div>
            <h2 className="text-h3 font-semibold text-foreground">
              {employee.firstName} {employee.lastName}
            </h2>
            <p className="text-sm text-muted">{employee.role}</p>
            <div className="mt-2 flex flex-wrap gap-2 text-xs text-muted">
              <span>{employee.department}</span>
              <span>•</span>
              <span>Joined {employee.joinDate}</span>
              <span>•</span>
              <span>{employee.status}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-lg border border-border bg-surface p-6 shadow-card">
          <h3 className="text-base font-semibold text-foreground">Personal Information</h3>
          <div className="mt-4 space-y-2 text-sm text-muted">
            <p>Email: {employee.email}</p>
            <p>Phone: {employee.phone}</p>
            <p>Address: 455 Pine Street, San Francisco, CA</p>
            <p>Emergency Contact: Mia Robinson - (555) 234-1204</p>
          </div>
        </div>
        <div className="rounded-lg border border-border bg-surface p-6 shadow-card">
          <h3 className="text-base font-semibold text-foreground">Employment Details</h3>
          <div className="mt-4 space-y-2 text-sm text-muted">
            <p>Department: {employee.department}</p>
            <p>Role: {employee.role}</p>
            <p>Salary: ${employee.salary.toLocaleString()}</p>
            <p>Manager: Jordan Blake</p>
          </div>
        </div>
        <div className="rounded-lg border border-border bg-surface p-6 shadow-card">
          <h3 className="text-base font-semibold text-foreground">Attendance Summary</h3>
          <div className="mt-4 space-y-2 text-sm text-muted">
            <p>Attendance Rate: {employee.attendanceRate}%</p>
            <p>Late Arrivals: 2 this month</p>
            <p>Remote Days: 4 this month</p>
          </div>
        </div>
        <div className="rounded-lg border border-border bg-surface p-6 shadow-card">
          <h3 className="text-base font-semibold text-foreground">Leave Balance</h3>
          <div className="mt-4 space-y-2 text-sm text-muted">
            <p>Annual Leave: {employee.leaveBalance} days</p>
            <p>Sick Leave: 6 days</p>
            <p>Personal Leave: 3 days</p>
          </div>
        </div>
        <div className="rounded-lg border border-border bg-surface p-6 shadow-card lg:col-span-2">
          <h3 className="text-base font-semibold text-foreground">Performance Review</h3>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <div>
              <p className="text-sm font-medium text-foreground">Goal Completion</p>
              <p className="text-sm text-muted">92% on track</p>
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">Manager Feedback</p>
              <p className="text-sm text-muted">Exceeds expectations</p>
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">Next Review</p>
              <p className="text-sm text-muted">July 15, 2024</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EmployeeDetails
