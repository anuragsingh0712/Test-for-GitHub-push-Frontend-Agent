import { Link, useLocation } from 'react-router-dom'

const Breadcrumbs = () => {
  const location = useLocation()
  const segments = location.pathname.split('/').filter(Boolean)

  return (
    <div className="flex items-center gap-2 text-sm text-muted">
      <Link to="/dashboard" className="hover:text-foreground">
        Dashboard
      </Link>
      {segments.map((segment, index) => {
        const path = `/${segments.slice(0, index + 1).join('/')}`
        const label = segment.replace('-', ' ')
        return (
          <div key={path} className="flex items-center gap-2">
            <span>/</span>
            <Link to={path} className="capitalize hover:text-foreground">
              {label}
            </Link>
          </div>
        )
      })}
    </div>
  )
}

export default Breadcrumbs
