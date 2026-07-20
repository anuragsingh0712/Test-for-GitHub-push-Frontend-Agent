import { useState } from 'react'
import { attendanceRecords } from '../data/mockData'
import Breadcrumbs from '../components/Breadcrumbs'
import Modal from '../components/Modal'
import { CalendarCheck } from 'lucide-react'

const Attendance = () => {
  const [view, setView] = useState<'Daily' | 'Weekly' | 'Monthly'>('Daily')
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-h2 font-bold text-foreground">Attendance</h1>
          <Breadcrumbs />
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white"
        >
          <CalendarCheck size={16} />
          Mark Attendance
        </button>
      </div>

      <div className="rounded-lg border border-border bg-surface p-4 shadow-card">
        <div className="flex flex-wrap gap-3">
          {(['Daily', 'Weekly', 'Monthly'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setView(tab)}
              className={`rounded-lg px-4 py-2 text-sm font-medium ${
                view === tab ? 'bg-primary text-white' : 'border border-border text-muted'
              }`}
            >
              {tab} Attendance
            </button>
          ))}
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-4">
          <select className="h-10 rounded-lg border border-border bg-white px-3 text-sm">
            <option>Employee</option>
            <option>Ava Robinson</option>
            <option>Liam Patel</option>
          </select>
          <select className="h-10 rounded-lg border border-border bg-white px-3 text-sm">
            <option>Department</option>
            <option>Engineering</option>
            <option>HR</option>
          </select>
          <input type="date" className="h-10 rounded-lg border border-border px-3 text-sm" />
          <select className="h-10 rounded-lg border border-border bg-white px-3 text-sm">
            <option>Status</option>
            <option>Present</option>
            <option>Remote</option>
            <option>Absent</option>
          </select>
        </div>
      </div>

      <div className="rounded-lg border border-border bg-surface p-4 shadow-card">
        <h3 className="text-base font-semibold text-foreground">{view} Attendance Log</h3>
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="text-xs uppercase text-muted">
              <tr>
                <th className="px-3 py-2">Employee</th>
                <th className="px-3 py-2">Date</th>
                <th className="px-3 py-2">Status</th>
                <th className="px-3 py-2">Hours</th>
              </tr>
            </thead>
            <tbody>
              {attendanceRecords.map((record) => (
                <tr key={record.id} className="border-t border-border">
                  <td className="px-3 py-2 text-foreground">{record.name}</td>
                  <td className="px-3 py-2 text-muted">{record.date}</td>
                  <td className="px-3 py-2">
                    <span
                      className={`rounded-full px-2 py-1 text-xs ${
                        record.status === 'Present'
                          ? 'bg-success/10 text-success'
                          : record.status === 'Remote'
                            ? 'bg-primary/10 text-primary'
                            : record.status === 'Late'
                              ? 'bg-warning/10 text-warning'
                              : 'bg-danger/10 text-danger'
                      }`}
                    >
                      {record.status}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-muted">{record.hours} hrs</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        title="Mark Attendance"
        onClose={() => setIsModalOpen(false)}
        actions={
          <>
            <button
              onClick={() => setIsModalOpen(false)}
              className="rounded-lg border border-border px-4 py-2 text-sm font-medium"
            >
              Cancel
            </button>
            <button
              onClick={() => setIsModalOpen(false)}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white"
            >
              Save
            </button>
          </>
        }
      >
        Record daily attendance and update working hours for selected employees.
      </Modal>
    </div>
  )
}

export default Attendance
