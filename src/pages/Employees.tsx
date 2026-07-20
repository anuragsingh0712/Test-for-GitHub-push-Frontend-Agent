import { useMemo, useState } from 'react'
import { employees } from '../data/mockData'
import { Filter, Search, Plus, FileDown, Eye, Pencil, Trash2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import TablePagination from '../components/TablePagination'
import Modal from '../components/Modal'
import Breadcrumbs from '../components/Breadcrumbs'

const Employees = () => {
  const navigate = useNavigate()
  const [isDeleteOpen, setIsDeleteOpen] = useState(false)
  const [page, setPage] = useState(1)
  const totalPages = 5

  const sortedEmployees = useMemo(() => employees.slice(0, 8), [])

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-h2 font-bold text-foreground">Employee List</h1>
          <Breadcrumbs />
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => navigate('/reports')}
            className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground hover:bg-slate-50"
          >
            <FileDown size={16} />
            Export
          </button>
          <button
            onClick={() => navigate('/employees/new')}
            className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white shadow-card hover:bg-blue-700"
          >
            <Plus size={16} />
            Add Employee
          </button>
        </div>
      </div>

      <div className="rounded-lg border border-border bg-surface p-4 shadow-card">
        <div className="grid gap-3 md:grid-cols-[2fr_repeat(3,1fr)]">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              placeholder="Search employee"
              className="h-10 w-full rounded-lg border border-border bg-white pl-9 pr-3 text-sm focus:border-primary focus:outline-none"
            />
          </div>
          <select className="h-10 rounded-lg border border-border bg-white px-3 text-sm">
            <option>Department</option>
            <option>Engineering</option>
            <option>HR</option>
            <option>Finance</option>
          </select>
          <select className="h-10 rounded-lg border border-border bg-white px-3 text-sm">
            <option>Role</option>
            <option>Manager</option>
            <option>Engineer</option>
            <option>Designer</option>
          </select>
          <select className="h-10 rounded-lg border border-border bg-white px-3 text-sm">
            <option>Status</option>
            <option>Active</option>
            <option>On Leave</option>
            <option>Inactive</option>
          </select>
        </div>
        <div className="mt-3 flex items-center gap-2 text-xs text-muted">
          <Filter size={14} />
          Filters applied: All employees
        </div>
      </div>

      <div className="rounded-lg border border-border bg-surface p-4 shadow-card">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="text-xs uppercase text-muted">
              <tr>
                <th className="px-3 py-3">Employee ID</th>
                <th className="px-3 py-3">Photo</th>
                <th className="px-3 py-3">Name</th>
                <th className="px-3 py-3">Department</th>
                <th className="px-3 py-3">Designation</th>
                <th className="px-3 py-3">Email</th>
                <th className="px-3 py-3">Phone</th>
                <th className="px-3 py-3">Status</th>
                <th className="px-3 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {sortedEmployees.map((employee) => (
                <tr
                  key={employee.id}
                  className="border-t border-border hover:bg-slate-50"
                >
                  <td className="px-3 py-3 text-xs font-medium text-muted">{employee.id}</td>
                  <td className="px-3 py-3">
                    <img
                      src={employee.avatar}
                      alt={employee.firstName}
                      className="h-9 w-9 rounded-full object-cover"
                    />
                  </td>
                  <td className="px-3 py-3">
                    <button
                      onClick={() => navigate(`/employees/${employee.id}`)}
                      className="font-semibold text-foreground hover:text-primary"
                    >
                      {employee.firstName} {employee.lastName}
                    </button>
                  </td>
                  <td className="px-3 py-3 text-muted">{employee.department}</td>
                  <td className="px-3 py-3 text-muted">{employee.role}</td>
                  <td className="px-3 py-3 text-muted">{employee.email}</td>
                  <td className="px-3 py-3 text-muted">{employee.phone}</td>
                  <td className="px-3 py-3">
                    <span
                      className={`rounded-full px-2 py-1 text-xs ${
                        employee.status === 'Active'
                          ? 'bg-success/10 text-success'
                          : employee.status === 'On Leave'
                            ? 'bg-warning/10 text-warning'
                            : 'bg-danger/10 text-danger'
                      }`}
                    >
                      {employee.status}
                    </span>
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => navigate(`/employees/${employee.id}`)}
                        className="rounded-md border border-border p-1 text-muted hover:text-primary"
                        aria-label="View"
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        onClick={() => navigate(`/employees/${employee.id}/edit`)}
                        className="rounded-md border border-border p-1 text-muted hover:text-primary"
                        aria-label="Edit"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        onClick={() => setIsDeleteOpen(true)}
                        className="rounded-md border border-border p-1 text-muted hover:text-danger"
                        aria-label="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <TablePagination
          page={page}
          totalPages={totalPages}
          onPrev={() => setPage((prev) => Math.max(1, prev - 1))}
          onNext={() => setPage((prev) => Math.min(totalPages, prev + 1))}
        />
      </div>

      <Modal
        isOpen={isDeleteOpen}
        title="Delete employee?"
        onClose={() => setIsDeleteOpen(false)}
        actions={
          <>
            <button
              onClick={() => setIsDeleteOpen(false)}
              className="rounded-lg border border-border px-4 py-2 text-sm font-medium"
            >
              Cancel
            </button>
            <button
              onClick={() => setIsDeleteOpen(false)}
              className="rounded-lg bg-danger px-4 py-2 text-sm font-medium text-white"
            >
              Delete
            </button>
          </>
        }
      >
        This action cannot be undone. The employee record will be permanently removed.
      </Modal>
    </div>
  )
}

export default Employees
