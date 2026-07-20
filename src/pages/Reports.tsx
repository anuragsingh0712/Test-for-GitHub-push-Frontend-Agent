import { useState } from 'react'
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
import Breadcrumbs from '../components/Breadcrumbs'
import { departmentDistribution, employeeGrowth } from '../data/mockData'

const Reports = () => {
  const [toast, setToast] = useState('')

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-h2 font-bold text-foreground">Reports</h1>
          <Breadcrumbs />
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setToast('Exported Excel report')}
            className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground"
          >
            Export Excel
          </button>
          <button
            onClick={() => setToast('Exported PDF report')}
            className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground"
          >
            Export PDF
          </button>
          <button
            onClick={() => setToast('Sent report to printer')}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white"
          >
            Print
          </button>
        </div>
      </div>

      {toast && (
        <div className="rounded-lg border border-success/30 bg-success/10 px-4 py-2 text-sm text-success">
          {toast}
        </div>
      )}

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-lg border border-border bg-surface p-6 shadow-card">
          <h3 className="text-base font-semibold text-foreground">Attendance Report</h3>
          <div className="mt-4 h-60">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={employeeGrowth}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Area dataKey="attendance" stroke="#16A34A" fill="#16A34A" fillOpacity={0.2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-lg border border-border bg-surface p-6 shadow-card">
          <h3 className="text-base font-semibold text-foreground">Department Report</h3>
          <div className="mt-4 h-60">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={departmentDistribution} dataKey="value" nameKey="name" innerRadius={50} outerRadius={90} fill="#2563EB" />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-lg border border-border bg-surface p-6 shadow-card">
          <h3 className="text-base font-semibold text-foreground">Salary Report</h3>
          <div className="mt-4 h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={employeeGrowth}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="employees" fill="#F59E0B" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-lg border border-border bg-surface p-6 shadow-card">
          <h3 className="text-base font-semibold text-foreground">Leave Report</h3>
          <div className="mt-4 h-60">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={employeeGrowth}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Area dataKey="employees" stroke="#DC2626" fill="#DC2626" fillOpacity={0.2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Reports
