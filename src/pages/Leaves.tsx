import { useMemo, useState } from 'react'
import { leaveRequests } from '../data/mockData'
import Breadcrumbs from '../components/Breadcrumbs'
import Modal from '../components/Modal'

const tabs = ['Pending', 'Approved', 'Rejected', 'Cancelled'] as const

const Leaves = () => {
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>('Pending')
  const [isApplyOpen, setIsApplyOpen] = useState(false)
  const [isActionOpen, setIsActionOpen] = useState(false)
  const [actionMessage, setActionMessage] = useState('')

  const filtered = useMemo(
    () => leaveRequests.filter((request) => request.status === activeTab),
    [activeTab]
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-h2 font-bold text-foreground">Leave Management</h1>
          <Breadcrumbs />
        </div>
        <button
          onClick={() => setIsApplyOpen(true)}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white"
        >
          Apply Leave
        </button>
      </div>

      <div className="flex flex-wrap gap-3">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`rounded-lg px-4 py-2 text-sm font-medium ${
              activeTab === tab ? 'bg-primary text-white' : 'border border-border text-muted'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="rounded-lg border border-border bg-surface p-4 shadow-card">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="text-xs uppercase text-muted">
              <tr>
                <th className="px-3 py-2">Employee</th>
                <th className="px-3 py-2">Leave Type</th>
                <th className="px-3 py-2">Dates</th>
                <th className="px-3 py-2">Reason</th>
                <th className="px-3 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((request) => (
                <tr key={request.id} className="border-t border-border">
                  <td className="px-3 py-2 text-foreground">{request.name}</td>
                  <td className="px-3 py-2 text-muted">{request.type}</td>
                  <td className="px-3 py-2 text-muted">
                    {request.startDate} - {request.endDate}
                  </td>
                  <td className="px-3 py-2 text-muted">{request.reason}</td>
                  <td className="px-3 py-2">
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => {
                          setActionMessage('Leave approved successfully.')
                          setIsActionOpen(true)
                        }}
                        className="rounded-md border border-border px-2 py-1 text-xs"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => {
                          setActionMessage('Leave request has been rejected.')
                          setIsActionOpen(true)
                        }}
                        className="rounded-md border border-border px-2 py-1 text-xs"
                      >
                        Reject
                      </button>
                      <button
                        onClick={() => {
                          setActionMessage('Leave request cancelled.')
                          setIsActionOpen(true)
                        }}
                        className="rounded-md border border-border px-2 py-1 text-xs"
                      >
                        Cancel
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
        isOpen={isApplyOpen}
        title="Apply Leave"
        onClose={() => setIsApplyOpen(false)}
        actions={
          <>
            <button
              onClick={() => setIsApplyOpen(false)}
              className="rounded-lg border border-border px-4 py-2 text-sm font-medium"
            >
              Cancel
            </button>
            <button
              onClick={() => setIsApplyOpen(false)}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white"
            >
              Submit
            </button>
          </>
        }
      >
        <div className="space-y-3">
          <input className="h-10 w-full rounded-lg border border-border px-3" placeholder="Leave type" />
          <textarea className="h-20 w-full rounded-lg border border-border px-3 py-2" placeholder="Reason" />
          <div className="grid grid-cols-2 gap-3">
            <input type="date" className="h-10 rounded-lg border border-border px-3" />
            <input type="date" className="h-10 rounded-lg border border-border px-3" />
          </div>
          <input type="file" className="w-full rounded-lg border border-border px-3 py-2 text-sm" />
        </div>
      </Modal>

      <Modal
        isOpen={isActionOpen}
        title="Leave Update"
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

export default Leaves
