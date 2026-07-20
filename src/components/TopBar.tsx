import { Bell, Search } from 'lucide-react'

const TopBar = () => {
  return (
    <header className="sticky top-0 z-20 flex h-[72px] items-center justify-between border-b border-border bg-surface px-6 py-4 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="text"
            placeholder="Search employees, departments, reports"
            className="h-10 w-80 rounded-lg border border-border bg-white pl-9 pr-3 text-sm text-foreground focus:border-primary focus:outline-none"
          />
        </div>
        <span className="hidden rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent lg:inline">
          Q2 Performance Review
        </span>
      </div>
      <div className="flex items-center gap-4">
        <button className="relative rounded-full border border-border p-2 text-muted hover:text-foreground">
          <Bell size={18} />
          <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-danger" />
        </button>
        <div className="flex items-center gap-3">
          <img
            src="https://i.pravatar.cc/100?img=15"
            alt="Profile"
            className="h-10 w-10 rounded-full object-cover"
          />
          <div className="hidden text-sm sm:block">
            <p className="font-semibold text-foreground">Jordan Blake</p>
            <p className="text-xs text-muted">HR Admin</p>
          </div>
        </div>
      </div>
    </header>
  )
}

export default TopBar
