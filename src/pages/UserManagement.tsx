import { useState } from 'react'
import { userAccounts } from '../data/mockData'
import Breadcrumbs from '../components/Breadcrumbs'
import Modal from '../components/Modal'
import { useNavigate } from 'react-router-dom'

const UserManagement = () => {
  const navigate = useNavigate()
  const [isResetOpen, setIsResetOpen] = useState(false)
  const [actionMessage, setActionMessage] = useState('')
  const [isActionOpen, setIsActionOpen] = useState(false)

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-h2 font-bold text-foreground">User Management</h1>
          <Breadcrumbs />
        </div>
        <button
          onClick={() => navigate('/users/new')}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white"
        >
          Create User
        </button>
      </div>

      <div className="rounded-lg border border-border bg-surface p-4 shadow-card">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="text-xs uppercase text-muted">
              <tr>
                <th className="px-3 py-2">Name</th>
                <th className="px-3 py-2">Email</th>
                <th className="px-3 py-2">Role</th>
                <th className="px-3 py-2">Status</th>
                <th className="px-3 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {userAccounts.map((user) => (
                <tr key={user.id} className="border-t border-border">
                  <td className="px-3 py-2 text-foreground">{user.name}</td>
                  <td className="px-3 py-2 text-muted">{user.email}</td>
                  <td className="px-3 py-2 text-muted">{user.role}</td>
                  <td className="px-3 py-2">
                    <span
                      className={`rounded-full px-2 py-1 text-xs ${
                        user.status === 'Active' ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>
                  <td className="px-3 py-2">
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => {
                          setActionMessage('Role assignment updated for this user.')
                          setIsActionOpen(true)
                        }}
                        className="rounded-md border border-border px-2 py-1 text-xs"
                      >
                        Assign Role
                      </button>
                      <button
                        onClick={() => {
                          setActionMessage('User has been deactivated.')
                          setIsActionOpen(true)
                        }}
                        className="rounded-md border border-border px-2 py-1 text-xs"
                      >
                        Deactivate
                      </button>
                      <button
                        onClick={() => setIsResetOpen(true)}
                        className="rounded-md border border-border px-2 py-1 text-xs"
                      >
                        Reset Password
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        isOpen={isResetOpen}
        title="Reset Password"
        onClose={() => setIsResetOpen(false)}
        actions={
          <>
            <button
              onClick={() => setIsResetOpen(false)}
              className="rounded-lg border border-border px-4 py-2 text-sm font-medium"
            >
              Cancel
            </button>
            <button
              onClick={() => setIsResetOpen(false)}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white"
            >
              Send Reset Link
            </button>
          </>
        }
      >
        A password reset email will be sent to the selected user.
      </Modal>

      <Modal
        isOpen={isActionOpen}
        title="User Update"
        onClose={() => setIsActionOpen(false)}
        actions={
          <button
            onClick={() => setIsActionOpen(false)}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white"
          >
            Close
          </button>
        }
      >
        {actionMessage}
      </Modal>
    </div>
  )
}

export default UserManagement
