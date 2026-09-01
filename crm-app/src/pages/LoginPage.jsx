import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    if (sessionStorage.getItem('isAuthenticated') === 'true') {
      navigate('/dashboard', { replace: true })
    }
  }, [navigate])

  const handleLogin = (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)


    setTimeout(() => {

      const validEmail = email.trim().toLowerCase()
      if (
        (validEmail === 'admin@skyflinx.com' || validEmail === 'admin') &&
        password === 'admin'
      ) {
        sessionStorage.setItem('isAuthenticated', 'true')
        sessionStorage.setItem('userEmail', validEmail)
        setLoading(false)
        navigate('/dashboard', { replace: true })
      } else {
        setError('Invalid email or password. Try using the demo credentials.')
        setLoading(false)
      }
    }, 800)
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-background overflow-hidden p-6">
      {/* Decorative ambient background glows */}
      <div className="bg-shape-1"></div>
      <div className="bg-shape-2"></div>

      <div className="w-full max-w-md glass-card rounded-3xl p-8 md:p-10 shadow-2xl border border-white/10 z-10 animate-fade-in-up">
        {/* Logo and Header */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-14 h-14 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container shadow-lg shadow-primary/20 mb-4">
            <span className="material-symbols-outlined text-3xl">radar</span>
          </div>
          <h1 className="font-headline-md text-headline-md font-bold text-primary tracking-wide">
            WELCOME TO CRM LEAD MANAGEMENT
          </h1>
          <p className="text-on-surface-variant text-sm mt-2 font-body-md opacity-80">
            Log in to manage your high-value prospects
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-6 p-4 rounded-xl bg-error-container/20 border border-error/30 text-error text-sm flex items-center gap-3 animate-fade-in-up">
            <span className="material-symbols-outlined text-lg">error</span>
            <span>{error}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleLogin} className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-label-caps text-on-surface-variant opacity-80" htmlFor="email">
              Username or Email
            </label>
            <input
              id="email"
              type="text"
              required
              placeholder="e.g. admin@skyflinx.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="glass-input rounded-xl px-4 py-3 text-sm focus:outline-none transition-all duration-300 placeholder:text-on-surface-variant/40"
            />
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center">
              <label className="text-sm font-label-caps text-on-surface-variant opacity-80" htmlFor="password">
                Password
              </label>
            </div>
            <input
              id="password"
              type="password"
              required
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="glass-input rounded-xl px-4 py-3 text-sm focus:outline-none transition-all duration-300 placeholder:text-on-surface-variant/40"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary rounded-xl py-3.5 mt-2 font-label-caps text-label-caps font-bold tracking-wider hover:opacity-90 active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <>
                <span className="material-symbols-outlined animate-spin">progress_activity</span>
                Logging in...
              </>
            ) : (
              <>
                <span className="material-symbols-outlined">login</span>
                Sign In
              </>
            )}
          </button>
        </form>

        {/* Demo Credentials Tip Box */}
        <div className="mt-8 p-4 rounded-xl bg-white/5 border border-white/5 text-xs text-on-surface-variant/90 leading-relaxed">
          <div className="flex items-center gap-2 text-secondary-fixed font-semibold font-label-caps mb-1">
            <span className="material-symbols-outlined text-sm">info</span>
            <span>Demo Credentials</span>
          </div>
          <p>
            Username: <code className="font-mono text-white bg-white/10 px-1 py-0.5 rounded">admin</code> or <code className="font-mono text-white bg-white/10 px-1 py-0.5 rounded">admin@skyflinx.com</code>
            <br />
            Password: <code className="font-mono text-white bg-white/10 px-1 py-0.5 rounded">admin</code>
          </p>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
