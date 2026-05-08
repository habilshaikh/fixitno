import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, Grid3X3, Calendar, Settings,
  LogOut, Sun, Moon, Menu, X, Zap, Heart,
} from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { getInitials } from '../../utils/helpers'

const NAV = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/services',  icon: Grid3X3,         label: 'Services'  },
  { to: '/bookings',  icon: Calendar,        label: 'Bookings'  },
  { to: '/saved',     icon: Heart,           label: 'Saved'     },
  { to: '/settings',  icon: Settings,        label: 'Settings'  },
]

function NavItem({ to, icon: Icon, label, collapsed, onClick }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group
         ${isActive
           ? 'bg-brand-500/15 text-brand-400 border border-brand-500/25'
           : 'text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-white/5'}`
      }
    >
      <Icon size={18} className="shrink-0" />
      {!collapsed && <span>{label}</span>}
    </NavLink>
  )
}

export default function AppLayout({ children }) {
  const { user, logout, toggleTheme, isDark } = useApp()
  const navigate = useNavigate()
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const SidebarContent = ({ onNav }) => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className={`flex items-center gap-2.5 p-4 mb-2 ${collapsed ? 'justify-center' : ''}`}>
        <div className="w-8 h-8 rounded-lg brand-gradient flex items-center justify-center shrink-0 shadow-glow-sm">
          <Zap size={16} className="text-white" />
        </div>
        {!collapsed && (
          <span className="font-display text-lg font-bold text-gradient">FixitNow</span>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 flex flex-col gap-1 px-2">
        {NAV.map(n => (
          <NavItem key={n.to} {...n} collapsed={collapsed} onClick={onNav} />
        ))}
      </nav>

      {/* Bottom */}
      <div className="p-2 border-t" style={{ borderColor: 'var(--border)' }}>
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium
                      transition-all hover:bg-white/5 mb-1`}
          style={{ color: 'var(--text-muted)' }}
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
          {!collapsed && <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>}
        </button>

        {/* User + Logout */}
        {user && (
          <div className={`flex ${collapsed ? 'flex-col' : 'items-center'} gap-2 mt-2`}>
            {!collapsed && (
              <div className="flex items-center gap-2 flex-1 min-w-0">
                <div className="w-8 h-8 rounded-full brand-gradient flex items-center justify-center text-white text-xs font-bold shrink-0">
                  {getInitials(user.name)}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold truncate" style={{ color: 'var(--text)' }}>{user.name}</p>
                  <p className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>{user.email}</p>
                </div>
              </div>
            )}
            <button
              onClick={handleLogout}
              className="p-2 rounded-lg hover:bg-red-500/10 hover:text-red-400 transition-all"
              style={{ color: 'var(--text-muted)' }}
              title="Logout"
            >
              <LogOut size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  )

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: 'var(--bg)' }}>
      {/* Desktop Sidebar */}
      <motion.aside
        animate={{ width: collapsed ? 68 : 240 }}
        transition={{ duration: 0.25, ease: 'easeInOut' }}
        className="hidden md:flex flex-col shrink-0 relative overflow-hidden"
        style={{
          background: 'var(--bg-card)',
          borderRight: '1px solid var(--border)',
        }}
      >
        <button
          onClick={() => setCollapsed(p => !p)}
          className="absolute top-4 right-3 p-1.5 rounded-lg hover:bg-white/5 transition-all z-10"
          style={{ color: 'var(--text-muted)' }}
        >
          <Menu size={16} />
        </button>
        <SidebarContent />
      </motion.aside>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-40 md:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }}
              transition={{ type: 'spring', stiffness: 400, damping: 35 }}
              className="fixed left-0 top-0 bottom-0 w-64 z-50 md:hidden flex flex-col"
              style={{ background: 'var(--bg-card)', borderRight: '1px solid var(--border)' }}
            >
              <button
                onClick={() => setMobileOpen(false)}
                className="absolute top-4 right-3 p-1.5 rounded-lg hover:bg-white/5 transition-all"
                style={{ color: 'var(--text-muted)' }}
              >
                <X size={16} />
              </button>
              <SidebarContent onNav={() => setMobileOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Mobile Header */}
        <div className="md:hidden flex items-center gap-3 px-4 py-3"
             style={{ borderBottom: '1px solid var(--border)', background: 'var(--bg-card)' }}>
          <button onClick={() => setMobileOpen(true)} style={{ color: 'var(--text-muted)' }}>
            <Menu size={20} />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md brand-gradient flex items-center justify-center">
              <Zap size={12} className="text-white" />
            </div>
            <span className="font-display font-bold text-gradient">FixitNow</span>
          </div>
        </div>

        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}
