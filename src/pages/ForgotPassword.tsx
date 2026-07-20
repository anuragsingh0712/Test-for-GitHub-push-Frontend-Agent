import { useNavigate } from 'react-router-dom'

const ForgotPassword = () => {
  const navigate = useNavigate()

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md rounded-xl border border-border bg-surface p-8 shadow-card">
        <h1 className="text-h2 font-bold text-foreground">Reset password</h1>
        <p className="mt-2 text-sm text-muted">We will send a recovery link to your email address.</p>
        <div className="mt-6 space-y-4">
          <div>
            <label className="text-sm font-medium text-foreground">Email address</label>
            <input
              type="email"
              placeholder="name@company.com"
              className="mt-2 h-11 w-full rounded-lg border border-border bg-white px-3 text-sm focus:border-primary focus:outline-none"
            />
          </div>
          <button
            onClick={() => navigate('/login')}
            className="h-11 w-full rounded-lg bg-primary text-sm font-medium text-white hover:bg-blue-700"
          >
            Send reset link
          </button>
          <button
            onClick={() => navigate(-1)}
            className="h-11 w-full rounded-lg border border-border text-sm font-medium text-foreground hover:bg-slate-50"
          >
            Back to login
          </button>
        </div>
      </div>
    </div>
  )
}

export default ForgotPassword
