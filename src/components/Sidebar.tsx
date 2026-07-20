import { NavLink } from 'react-router-dom'
import {
  Building2,
  CalendarCheck,
  FileText,
  LayoutDashboard,
  LogOut,
  Settings,
  Users,
  UserCog,
  ClipboardList,
} from 'lucide-react'

const navItems = [
  { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
  { label: 'Employees', to: '/employees', icon: Users },
  { label: 'Attendance', to: '/attendance', icon: CalendarCheck },
  { label: 'Leaves', to: '/leaves', icon: ClipboardList },
  { label: 'Reports', to: '/reports', icon: FileText },
  { label: 'Departments', to: '/departments', icon: Building2 },
  { label: 'Settings', to: '/settings', icon: Settings },
  { label: 'User Management', to: '/users', icon: UserCog },
]

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${
    isActive ? 'bg-primary text-white shadow-card' : 'text-slate-600 hover:bg-slate-100'
  }`

const Sidebar = () => {
  return (
    <aside className="flex h-screen w-64 flex-col border-r border-border bg-surface px-4 py-6">
      <div className="mb-8 flex items-center gap-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white">EMS</div>
        <div>
          <p className="text-sm font-semibold text-foreground">Employee Portal</p>
          <p className="text-xs text-muted">HR Management</p>
        </div>
      </div>
      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon
          return (
            <NavLink key={item.to} to={item.to} className={linkClass}>
              <Icon size={18} />
              {item.label}
            </NavLink>
          )
        })}
      </nav>
      <div className="pt-4">
        <NavLink to="/login" className={linkClass}>
          <LogOut size={18} />
          Logout
        </NavLink>
      </div>
    </aside>
  )
}

export default Sidebar
