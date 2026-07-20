import { useNavigate } from 'react-router-dom'
import { departments } from '../data/mockData'
import Breadcrumbs from '../components/Breadcrumbs'
import { Building2 } from 'lucide-react'

const Departments = () => {
  const navigate = useNavigate()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-h2 font-bold text-foreground">Departments</h1>
        <Breadcrumbs />
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {departments.map((department) => (
          <div key={department.id} className="rounded-lg border border-border bg-surface p-5 shadow-card">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Building2 size={18} />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-foreground">{department.name}</h3>
                  <p className="text-xs text-muted">Head: {department.head}</p>
                </div>
              </div>
              <span className="rounded-full bg-slate-100 px-2 py-1 text-xs text-muted">
                {department.employees} employees
              </span>
            </div>
            <div className="mt-4 flex items-center justify-between text-sm text-muted">
              <span>Budget</span>
              <span className="font-semibold text-foreground">{department.budget}</span>
            </div>
            <button
              onClick={() => navigate(`/departments/${department.id}`)}
              className="mt-4 w-full rounded-lg border border-border px-3 py-2 text-sm font-medium text-foreground hover:bg-slate-50"
            >
              Manage Department
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Departments
