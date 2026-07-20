import { useState } from 'react'
import Breadcrumbs from '../components/Breadcrumbs'

const Settings = () => {
  const [notice, setNotice] = useState('')

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-h2 font-bold text-foreground">Settings</h1>
        <Breadcrumbs />
      </div>

      {notice && (
        <div className="rounded-lg border border-success/30 bg-success/10 px-4 py-2 text-sm text-success">
          {notice}
        </div>
      )}

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-lg border border-border bg-surface p-6 shadow-card">
          <h3 className="text-base font-semibold text-foreground">Profile</h3>
          <div className="mt-4 space-y-3 text-sm">
            <input className="h-11 w-full rounded-lg border border-border px-3" placeholder="Full name" />
            <input className="h-11 w-full rounded-lg border border-border px-3" placeholder="Email" />
            <input className="h-11 w-full rounded-lg border border-border px-3" placeholder="Role" />
          </div>
        </div>
        <div className="rounded-lg border border-border bg-surface p-6 shadow-card">
          <h3 className="text-base font-semibold text-foreground">Change Password</h3>
          <div className="mt-4 space-y-3 text-sm">
            <input type="password" className="h-11 w-full rounded-lg border border-border px-3" placeholder="Current password" />
            <input type="password" className="h-11 w-full rounded-lg border border-border px-3" placeholder="New password" />
            <input type="password" className="h-11 w-full rounded-lg border border-border px-3" placeholder="Confirm password" />
          </div>
        </div>
        <div className="rounded-lg border border-border bg-surface p-6 shadow-card">
          <h3 className="text-base font-semibold text-foreground">Notification Settings</h3>
          <div className="mt-4 space-y-3 text-sm text-muted">
            <label className="flex items-center justify-between">
              Email alerts
              <input type="checkbox" className="h-4 w-4" defaultChecked />
            </label>
            <label className="flex items-center justify-between">
              Push notifications
              <input type="checkbox" className="h-4 w-4" />
            </label>
            <label className="flex items-center justify-between">
              Weekly summary
              <input type="checkbox" className="h-4 w-4" defaultChecked />
            </label>
          </div>
        </div>
        <div className="rounded-lg border border-border bg-surface p-6 shadow-card">
          <h3 className="text-base font-semibold text-foreground">Theme & Language</h3>
          <div className="mt-4 space-y-3 text-sm">
            <select className="h-11 w-full rounded-lg border border-border px-3">
              <option>Light mode</option>
              <option>Dark mode</option>
            </select>
            <select className="h-11 w-full rounded-lg border border-border px-3">
              <option>English (US)</option>
              <option>Spanish</option>
              <option>French</option>
            </select>
          </div>
        </div>
        <div className="rounded-lg border border-border bg-surface p-6 shadow-card xl:col-span-2">
          <h3 className="text-base font-semibold text-foreground">Two-factor Authentication</h3>
          <p className="mt-2 text-sm text-muted">Increase account security with a second verification method.</p>
          <button
            onClick={() => setNotice('Two-factor authentication enabled successfully.')}
            className="mt-4 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white"
          >
            Enable 2FA
          </button>
        </div>
      </div>
    </div>
  )
}

export default Settings
