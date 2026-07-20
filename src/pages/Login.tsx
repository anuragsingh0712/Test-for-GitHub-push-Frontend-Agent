import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

const Login = () => {
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)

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
            if (isLoading) return
            setIsLoading(true)
            window.setTimeout(() => {
              navigate('/dashboard')
            }, 600)
          }}
          className="space-y-4"
        >
          <div>
            <label className="text-sm font-medium text-foreground">Email</label>
            <input
              type="email"
              placeholder="name@company.com"
              className="mt-2 h-11 w-full rounded-lg border border-border bg-white px-3 text-sm focus:border-primary focus:outline-none disabled:cursor-not-allowed disabled:bg-slate-100"
              required
              disabled={isLoading}
            />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="mt-2 h-11 w-full rounded-lg border border-border bg-white px-3 text-sm focus:border-primary focus:outline-none disabled:cursor-not-allowed disabled:bg-slate-100"
              required
              disabled={isLoading}
            />
          </div>
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-muted">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-border"
                disabled={isLoading}
              />
              Remember me
            </label>
            <Link to="/forgot-password" className="text-primary hover:underline">
              Forgot password?
            </Link>
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary text-sm font-medium text-white shadow-card transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-400"
          >
            {isLoading ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                Signing in...
              </>
            ) : (
              'Login'
            )}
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
