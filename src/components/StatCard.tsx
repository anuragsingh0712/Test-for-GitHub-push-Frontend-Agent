import type { ReactNode } from 'react'

interface StatCardProps {
  label: string
  value: string
  change: string
  icon: ReactNode
}

const StatCard = ({ label, value, change, icon }: StatCardProps) => {
  return (
    <div className="rounded-lg border border-border bg-surface p-4 shadow-card">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted">{label}</p>
          <p className="text-2xl font-semibold text-foreground">{value}</p>
        </div>
        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
          {icon}
        </div>
      </div>
      <p className="mt-3 text-xs text-success">{change}</p>
    </div>
  )
}

export default StatCard
