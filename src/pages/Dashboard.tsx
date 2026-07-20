import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { activityIcons } from '../utils/activityIcons'
import { activities, departmentDistribution, employeeGrowth, notifications } from '../data/mockData'
import StatCard from '../components/StatCard'
import { CalendarCheck, ClipboardList, Users, Building2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Breadcrumbs from '../components/Breadcrumbs'

const Dashboard = () => {
  const navigate = useNavigate()

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm text-muted">Welcome back, Jordan</p>
          <h1 className="text-h1 font-bold text-foreground">HR Dashboard</h1>
          <Breadcrumbs />
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => navigate('/employees/new')}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white shadow-card hover:bg-blue-700"
          >
            Add Employee
          </button>
          <button
            onClick={() => navigate('/reports')}
            className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground hover:bg-slate-50"
          >
            View Reports
          </button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Employees" value="156" change="+8% from last month" icon={<Users size={20} />} />
        <StatCard label="Departments" value="12" change="+2 new teams" icon={<Building2 size={20} />} />
        <StatCard label="Today's Attendance" value="142" change="91% present" icon={<CalendarCheck size={20} />} />
        <StatCard label="Pending Leaves" value="7" change="3 approvals needed" icon={<ClipboardList size={20} />} />
      </div>

      <div className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <div className="rounded-lg border border-border bg-surface p-6 shadow-card">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-h3 font-semibold text-foreground">Employee Growth</h2>
              <p className="text-sm text-muted">Headcount trend across the year</p>
            </div>
            <button
              onClick={() => navigate('/reports')}
              className="rounded-lg border border-border px-3 py-2 text-xs font-medium text-foreground hover:bg-slate-50"
            >
              Export
            </button>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={employeeGrowth} barSize={28}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="employees" fill="#2563EB" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-lg border border-border bg-surface p-6 shadow-card">
          <h2 className="text-h3 font-semibold text-foreground">Department Distribution</h2>
          <p className="text-sm text-muted">Workforce by department</p>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={departmentDistribution}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={4}
                  fill="#14B8A6"
                />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <div className="rounded-lg border border-border bg-surface p-6 shadow-card">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-h3 font-semibold text-foreground">Attendance Trend</h2>
              <p className="text-sm text-muted">Daily attendance percentage</p>
            </div>
            <button
              onClick={() => navigate('/attendance')}
              className="rounded-lg border border-border px-3 py-2 text-xs font-medium text-foreground hover:bg-slate-50"
            >
              Open Attendance
            </button>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={employeeGrowth}>
                <defs>
                  <linearGradient id="attendance" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#14B8A6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#14B8A6" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Area dataKey="attendance" stroke="#14B8A6" fill="url(#attendance)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="space-y-6">
          <div className="rounded-lg border border-border bg-surface p-6 shadow-card">
            <h2 className="text-h3 font-semibold text-foreground">Recent Activities</h2>
            <div className="mt-4 space-y-4">
              {activities.map((activity) => (
                <div key={activity.id} className="flex items-start gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                    {activityIcons[activity.id]}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{activity.message}</p>
                    <p className="text-xs text-muted">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-lg border border-border bg-surface p-6 shadow-card">
            <h2 className="text-h3 font-semibold text-foreground">Notifications</h2>
            <div className="mt-4 space-y-3">
              {notifications.map((notification) => (
                <div key={notification.id} className="rounded-lg border border-border p-3">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-foreground">{notification.title}</p>
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs ${
                        notification.status === 'Unread'
                          ? 'bg-warning/20 text-warning'
                          : 'bg-slate-100 text-muted'
                      }`}
                    >
                      {notification.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-muted">{notification.detail}</p>
                  <p className="mt-2 text-[11px] text-muted">{notification.time}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
