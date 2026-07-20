import { useNavigate, useParams } from 'react-router-dom'
import Breadcrumbs from '../components/Breadcrumbs'

const AddEmployee = () => {
  const navigate = useNavigate()
  const { id } = useParams()

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-h2 font-bold text-foreground">{id ? 'Edit Employee' : 'Add Employee'}</h1>
          <Breadcrumbs />
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => navigate('/employees')}
            className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground"
          >
            Cancel
          </button>
          <button
            onClick={() => navigate('/employees')}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white"
          >
            Save
          </button>
        </div>
      </div>

      <form className="grid gap-6 rounded-lg border border-border bg-surface p-6 shadow-card lg:grid-cols-2">
        <div>
          <label className="text-sm font-medium text-foreground">First Name</label>
          <input className="mt-2 h-11 w-full rounded-lg border border-border px-3" placeholder="First name" />
        </div>
        <div>
          <label className="text-sm font-medium text-foreground">Last Name</label>
          <input className="mt-2 h-11 w-full rounded-lg border border-border px-3" placeholder="Last name" />
        </div>
        <div>
          <label className="text-sm font-medium text-foreground">Email</label>
          <input type="email" className="mt-2 h-11 w-full rounded-lg border border-border px-3" placeholder="name@company.com" />
        </div>
        <div>
          <label className="text-sm font-medium text-foreground">Phone</label>
          <input className="mt-2 h-11 w-full rounded-lg border border-border px-3" placeholder="(555) 010-1234" />
        </div>
        <div>
          <label className="text-sm font-medium text-foreground">Date of Birth</label>
          <input type="date" className="mt-2 h-11 w-full rounded-lg border border-border px-3" />
        </div>
        <div>
          <label className="text-sm font-medium text-foreground">Gender</label>
          <select className="mt-2 h-11 w-full rounded-lg border border-border px-3">
            <option>Female</option>
            <option>Male</option>
            <option>Non-binary</option>
          </select>
        </div>
        <div>
          <label className="text-sm font-medium text-foreground">Department</label>
          <select className="mt-2 h-11 w-full rounded-lg border border-border px-3">
            <option>Engineering</option>
            <option>HR</option>
            <option>Finance</option>
          </select>
        </div>
        <div>
          <label className="text-sm font-medium text-foreground">Role</label>
          <input className="mt-2 h-11 w-full rounded-lg border border-border px-3" placeholder="Role" />
        </div>
        <div>
          <label className="text-sm font-medium text-foreground">Manager</label>
          <input className="mt-2 h-11 w-full rounded-lg border border-border px-3" placeholder="Manager" />
        </div>
        <div>
          <label className="text-sm font-medium text-foreground">Joining Date</label>
          <input type="date" className="mt-2 h-11 w-full rounded-lg border border-border px-3" />
        </div>
        <div>
          <label className="text-sm font-medium text-foreground">Salary</label>
          <input type="number" className="mt-2 h-11 w-full rounded-lg border border-border px-3" placeholder="$0" />
        </div>
        <div>
          <label className="text-sm font-medium text-foreground">Address</label>
          <input className="mt-2 h-11 w-full rounded-lg border border-border px-3" placeholder="Street address" />
        </div>
        <div>
          <label className="text-sm font-medium text-foreground">State</label>
          <input className="mt-2 h-11 w-full rounded-lg border border-border px-3" placeholder="State" />
        </div>
        <div>
          <label className="text-sm font-medium text-foreground">City</label>
          <input className="mt-2 h-11 w-full rounded-lg border border-border px-3" placeholder="City" />
        </div>
        <div>
          <label className="text-sm font-medium text-foreground">Zip Code</label>
          <input className="mt-2 h-11 w-full rounded-lg border border-border px-3" placeholder="Zip code" />
        </div>
        <div>
          <label className="text-sm font-medium text-foreground">Profile Picture Upload</label>
          <input type="file" className="mt-2 w-full rounded-lg border border-border px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="text-sm font-medium text-foreground">Resume Upload</label>
          <input type="file" className="mt-2 w-full rounded-lg border border-border px-3 py-2 text-sm" />
        </div>
        <div className="rounded-lg border border-dashed border-border bg-slate-50 p-4 text-xs text-muted lg:col-span-2">
          <p className="font-semibold text-foreground">Validation checklist</p>
          <ul className="mt-2 list-disc space-y-1 pl-4">
            <li>Mandatory fields, email and phone format</li>
            <li>Salary numeric, DOB future validation</li>
            <li>Upload file type and size limit checks</li>
            <li>Duplicate email detection</li>
          </ul>
        </div>
      </form>
    </div>
  )
}

export default AddEmployee
