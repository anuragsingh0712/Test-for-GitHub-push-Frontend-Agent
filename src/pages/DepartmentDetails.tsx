import { useNavigate, useParams } from 'react-router-dom'
import { departments } from '../data/mockData'
import Breadcrumbs from '../components/Breadcrumbs'

const DepartmentDetails = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const department = departments.find((item) => item.id === id) || departments[0]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-h2 font-bold text-foreground">Department Overview</h1>
          <Breadcrumbs />
        </div>
        <button
          onClick={() => navigate(-1)}
          className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground"
        >
          Back
        </button>
      </div>

      <div className="rounded-lg border border-border bg-surface p-6 shadow-card">
        <h2 className="text-h3 font-semibold text-foreground">{department.name}</h2>
        <p className="mt-2 text-sm text-muted">Department head: {department.head}</p>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <div>
            <p className="text-xs text-muted">Total Employees</p>
            <p className="text-lg font-semibold text-foreground">{department.employees}</p>
          </div>
          <div>
            <p className="text-xs text-muted">Budget</p>
            <p className="text-lg font-semibold text-foreground">{department.budget}</p>
          </div>
          <div>
            <p className="text-xs text-muted">Open Roles</p>
            <p className="text-lg font-semibold text-foreground">3</p>
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-border bg-surface p-6 shadow-card">
        <h3 className="text-base font-semibold text-foreground">Department Notes</h3>
        <p className="mt-2 text-sm text-muted">
          Focused on scaling core systems, improving operational efficiency, and driving team development.
        </p>
        <button
          onClick={() => navigate('/employees')}
          className="mt-4 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white"
        >
          View Employees
        </button>
      </div>
    </div>
  )
}

export default DepartmentDetails
