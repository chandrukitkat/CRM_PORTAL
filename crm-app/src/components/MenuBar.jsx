import { NavLink } from 'react-router-dom'

const MobileNavLink = ({ to, icon, label }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex flex-col items-center justify-center text-xs px-3 py-1 rounded-lg transition-colors duration-200 ${
        isActive ? 'text-secondary-fixed' : 'text-on-surface-variant opacity-80'
      }`
    }
  >
    <span className="material-symbols-outlined text-lg">{icon}</span>
    <span className="mt-1">{label}</span>
  </NavLink>
)

export default function MenuBar({ navItems = [] }) {
  return (
    <div className="md:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-50">
      <nav className="bg-surface-container/80 backdrop-blur-lg rounded-full px-3 py-2 flex items-center gap-1 shadow-lg">
        {navItems.slice(0, 5).map((item) => (
          <MobileNavLink key={item.to} {...item} />
        ))}
      </nav>
    </div>
  )
}
