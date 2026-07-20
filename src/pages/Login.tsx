import { useNavigate, Link } from 'react-router-dom'

const Login = () => {
  const navigate = useNavigate()

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md rounded-xl border border-border bg-surface p-8 shadow-card">
        <div className="mb-6 text-center">
          <h1 className="text-h2 font-bold text-foreground">Employee Management Portal</h1>
          <p className="mt-2 text-sm text-muted">Sign in to manage employees and HR operations.</p>
        </div>
        <form
          onSubmit={(event) => {
            event.preventDefault()
            navigate('/dashboard')
          }}
          className="space-y-4"
        >
          <div>
            <label className="text-sm font-medium text-foreground">Email</label>
            <input
              type="email"
              placeholder="name@company.com"
              className="mt-2 h-11 w-full rounded-lg border border-border bg-white px-3 text-sm focus:border-primary focus:outline-none"
              required
            />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="mt-2 h-11 w-full rounded-lg border border-border bg-white px-3 text-sm focus:border-primary focus:outline-none"
              required
            />
          </div>
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-muted">
              <input type="checkbox" className="h-4 w-4 rounded border-border" />
              Remember me
            </label>
            <Link to="/forgot-password" className="text-primary hover:underline">
              Forgot password?
            </Link>
          </div>
          <button
            type="submit"
            className="h-11 w-full rounded-lg bg-primary text-sm font-medium text-white shadow-card hover:bg-blue-700"
          >
            Login
          </button>
        </form>
        <div className="mt-6 rounded-lg border border-dashed border-border bg-slate-50 p-4 text-xs text-muted">
          <p className="font-semibold text-foreground">Validation states</p>
          <ul className="mt-2 list-disc space-y-1 pl-4">
            <li>Invalid email format</li>
            <li>Required email and password</li>
            <li>Wrong credentials or account locked</li>
            <li>Loading and success login states</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Login
