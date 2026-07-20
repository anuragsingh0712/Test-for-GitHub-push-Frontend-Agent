interface TablePaginationProps {
  page: number
  totalPages: number
  onPrev: () => void
  onNext: () => void
}

const TablePagination = ({ page, totalPages, onPrev, onNext }: TablePaginationProps) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-sm text-muted">
      <div className="flex items-center gap-2">
        <span>Rows per page</span>
        <select className="rounded-md border border-border bg-white px-2 py-1 text-sm">
          <option>10</option>
          <option>20</option>
          <option>30</option>
        </select>
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={onPrev}
          className="rounded-md border border-border px-3 py-1 text-sm hover:bg-slate-100"
        >
          Previous
        </button>
        <span>
          Page {page} of {totalPages}
        </span>
        <button
          onClick={onNext}
          className="rounded-md border border-border px-3 py-1 text-sm hover:bg-slate-100"
        >
          Next
        </button>
      </div>
      <div className="flex items-center gap-2">
        <span>Jump to</span>
        <input
          type="number"
          defaultValue={page}
          className="w-16 rounded-md border border-border px-2 py-1 text-sm"
        />
      </div>
    </div>
  )
}

export default TablePagination
