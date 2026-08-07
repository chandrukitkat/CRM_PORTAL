import { Link, NavLink, Outlet } from 'react-router-dom'
import { useState } from 'react'
import MenuBar from './MenuBar'

const navItems = [
  {
    label: 'Menu',
    to: '/dashboard',
    icon: 'dashboard',
    subItems: [
      { label: 'Overview', to: '/dashboard/overview',  },
      { label: 'Leads', to: '/leads', },
  { label: 'Analytics', to: '/analytics',  },
  { label: 'Interactive', to: '/interactive-analytics',  },
  { label: 'Pipeline', to: '/pipeline',  },
  { label: 'Settings', to: '/settings',  },
  { label: 'Logout', to: '/logout',  },
    ],
  },

]

const SidebarLink = ({ to, icon, label }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex items-center gap-3 px-4 py-3 rounded-lg font-label-caps text-label-caps transition-all duration-300 ${
        isActive
          ? 'text-secondary-container font-bold border-l-4 border-secondary-fixed bg-white/5 backdrop-blur-2xl'
          : 'text-on-surface-variant opacity-70 hover:bg-white/5 hover:backdrop-blur-2xl hover:translate-x-1'
      }`
    }
  >
    <span className="material-symbols-outlined">{icon}</span>
    {label}
  </NavLink>
)

function ExpandableSidebarLink({ item }) {
  const [open, setOpen] = useState(false)

  return (
    <div>
      <button
        onClick={() => setOpen((s) => !s)}
        className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-lg font-label-caps text-label-caps transition-all duration-300 ${
          open
            ? 'text-secondary-container font-bold border-l-4 border-secondary-fixed bg-white/5 backdrop-blur-2xl'
            : 'text-on-surface-variant opacity-70 hover:bg-white/5 hover:backdrop-blur-2xl hover:translate-x-1'
        }`}
        aria-expanded={open}
      >
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined">{item.icon}</span>
          {item.label}
        </div>
        <span className="material-symbols-outlined text-sm">{open ? 'expand_less' : 'expand_more'}</span>
      </button>

      {open && (
        <div className="ml-6 mt-2 flex flex-col gap-2">
          {item.subItems.map((sub) => (
            <NavLink
              key={sub.to}
              to={sub.to}
              className={({ isActive }) =>
                `px-3 py-2 rounded-md text-sm transition-colors duration-200 ${
                  isActive ? 'text-secondary-fixed font-semibold' : 'text-on-surface-variant/80 hover:text-secondary-fixed'
                }`
              }
            >
              {sub.label}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  )
}



function Layout() {
  return (
    <div className="bg-background text-on-background min-h-screen overflow-hidden">
      <div className="bg-shape-1"></div>
      <div className="bg-shape-2"></div>

      <aside className="hidden md:flex flex-col h-screen w-64 fixed left-0 top-0 bg-surface-container/10 backdrop-blur-xl border-r border-white/10 shadow-xl shadow-primary/5 py-8 px-4 z-40">
        <div className="mb-10 px-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container shadow-lg">
            <span className="material-symbols-outlined">radar</span>
          </div>
          <div>
            <h1 className="font-headline-md text-headline-md font-bold text-primary">Sales Command</h1>
            <p className="font-label-caps text-label-caps text-on-surface-variant opacity-70 mt-1">Lead Gen v2.0</p>
          </div>
        </div>

        <Link to="/add-lead" className="mb-8 w-full py-3 rounded-lg bg-gradient-to-r from-primary-container to-inverse-primary text-on-primary-container font-bold shadow-[0_0_20px_rgba(157,78,221,0.4)] hover:shadow-[0_0_25px_rgba(157,78,221,0.6)] transition-all duration-300 flex items-center justify-center gap-2">
          <span className="material-symbols-outlined">add</span>
          New Lead
        </Link>

        <nav className="flex-1 flex flex-col gap-2">
          {navItems.map((item) => (
            item.subItems ? (
              <ExpandableSidebarLink key={item.to} item={item} />
            ) : (
              <SidebarLink key={item.to} {...item} />
            )
          ))}
        </nav>

        <div className="mt-auto flex flex-col gap-2 pt-8 border-t border-white/10">
          <NavLink to="/settings" className="flex items-center gap-3 px-4 py-3 rounded-lg text-on-surface-variant opacity-70 hover:bg-white/5 hover:backdrop-blur-2xl transition-all duration-300 hover:translate-x-1 font-label-caps text-label-caps">
            <span className="material-symbols-outlined">help</span>
            Help Center
          </NavLink>
          <NavLink to="/logout" className="flex items-center gap-3 px-4 py-3 rounded-lg text-on-surface-variant opacity-70 hover:bg-white/5 hover:backdrop-blur-2xl transition-all duration-300 hover:translate-x-1 font-label-caps text-label-caps">
            <span className="material-symbols-outlined">logout</span>
            Logout
          </NavLink>
        </div>
      </aside>

      <header className="fixed top-0 right-0 w-full md:w-[calc(100%-16rem)] z-50 bg-surface-container-low/10 backdrop-blur-md border-b border-white/5 shadow-sm flex justify-between items-center h-16 px-8">
        <div className="flex items-center gap-4 flex-1">
          <div className="relative w-full max-w-md focus-within:ring-2 focus-within:ring-secondary-container rounded-lg">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none">search</span>
            <input
              className="w-full bg-surface-container/20 border border-white/10 rounded-full py-2 pl-10 pr-4 text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:border-secondary-container focus:bg-surface-container/30 transition-all font-body-md"
              placeholder="Search leads, accounts, or tags..."
              type="text"
            />
          </div>
        </div>

        <div className="flex items-center gap-6">
          <button className="text-on-surface-variant hover:text-secondary-fixed transition-colors relative">
            <span className="material-symbols-outlined">notifications</span>
            <span className="absolute top-0 right-0 w-2 h-2 bg-tertiary rounded-full shadow-[0_0_8px_rgba(255,177,195,0.8)]"></span>
          </button>
          <button className="text-on-surface-variant hover:text-secondary-fixed transition-colors">
            <span className="material-symbols-outlined">apps</span>
          </button>
          <button className="px-4 py-1.5 border border-secondary-fixed/50 text-secondary-fixed rounded-full hover:bg-secondary-fixed/10 transition-colors font-label-caps text-label-caps flex items-center gap-2 shadow-[inset_0_0_10px_rgba(99,247,255,0.1)]">
            <span className="material-symbols-outlined text-sm">add</span>
            Add Lead
          </button>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-secondary-container to-primary-container p-[1px] cursor-pointer">
            <div className="w-full h-full rounded-full bg-surface overflow-hidden">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZrXdW_24FgxzcMI0n-GGLG-33OWk0NcLSL6TkkEb3ODDjNCfeXoKD9VREvKudrYrHP916o3CMwz8LQypnKgWIi9nt9SLSEfgQ4d2MhrWT4NJfh0dmmyYCqsAuddmai4oV4HK0E1YSh1fAQfAYN7eIqDcxT7bvFjfF7k2cGFhfYdhumcYaXOkRsrgNDf_SdQPwKI84qtPtM4thTZM_V4hdQ3MXG3roqomgeIqGPZaLdAcS_k4UPWfS"
                alt="Executive Profile"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </header>

      <MenuBar navItems={navItems} />

      <main className="md:ml-64 pt-24 px-4 md:px-container-margin pb-12 min-h-screen relative z-10">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout;
