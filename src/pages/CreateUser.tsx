import { useNavigate } from 'react-router-dom'
import Breadcrumbs from '../components/Breadcrumbs'

const CreateUser = () => {
  const navigate = useNavigate()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-h2 font-bold text-foreground">Create User</h1>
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
        <div className="grid gap-4 md:grid-cols-2">
          <input className="h-11 rounded-lg border border-border px-3" placeholder="Full name" />
          <input className="h-11 rounded-lg border border-border px-3" placeholder="Email" />
          <select className="h-11 rounded-lg border border-border px-3">
            <option>HR Admin</option>
            <option>Manager</option>
            <option>Employee</option>
          </select>
          <select className="h-11 rounded-lg border border-border px-3">
            <option>Active</option>
            <option>Suspended</option>
          </select>
        </div>
        <button
          onClick={() => navigate('/users')}
          className="mt-6 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white"
        >
          Save User
        </button>
      </div>
    </div>
  )
}

export default CreateUser
