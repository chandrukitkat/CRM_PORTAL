import { Link, useNavigate } from 'react-router-dom'

function LogoutPage() {
  const navigate = useNavigate()

  const handleLogout = () => {
    sessionStorage.removeItem('isAuthenticated')
    sessionStorage.removeItem('userEmail')
    navigate('/login', { replace: true })
  }

  return (
    <div className="max-w-2xl mx-auto glass-card rounded-3xl p-10 text-center">
      <span className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary-fixed/15 text-secondary-fixed mb-6">
        <span className="material-symbols-outlined text-4xl">logout</span>
      </span>
      <h2 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-background mb-4">Confirm Logout</h2>
      <p className="text-on-surface-variant font-body-lg mb-8">You’re about to sign out of Sales Command. Any unsaved changes will be lost. Continue if you’re ready to leave the workspace.</p>
      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <Link to="/dashboard" className="btn-ghost rounded-full px-6 py-3 text-on-surface-variant hover:text-white transition-colors">
          Stay Logged In
        </Link>
        <button onClick={handleLogout} className="btn-primary rounded-full px-6 py-3">Logout</button>
      </div>
    </div>
  )
}

export default LogoutPage;
