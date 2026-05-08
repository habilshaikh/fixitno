import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  // ── Theme ──────────────────────────────────────────────────────────────────
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('fn_theme')
    return saved ? saved === 'dark' : true
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    document.documentElement.classList.toggle('light', !isDark)
    localStorage.setItem('fn_theme', isDark ? 'dark' : 'light')
  }, [isDark])

  const toggleTheme = () => setIsDark(p => !p)

  // ── Auth ───────────────────────────────────────────────────────────────────
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('fn_user') || 'null') } catch { return null }
  })

  const login = (userData) => {
    const u = { ...userData, joinedAt: new Date().toISOString() }
    setUser(u)
    localStorage.setItem('fn_user', JSON.stringify(u))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('fn_user')
  }

  // ── Bookings ───────────────────────────────────────────────────────────────
  const [bookings, setBookings] = useState(() => {
    try { return JSON.parse(localStorage.getItem('fn_bookings') || '[]') } catch { return [] }
  })

  const addBooking = (booking) => {
    const b = { ...booking, id: Date.now(), createdAt: new Date().toISOString(), status: 'upcoming' }
    setBookings(prev => {
      const updated = [b, ...prev]
      localStorage.setItem('fn_bookings', JSON.stringify(updated))
      return updated
    })
    return b
  }

  const cancelBooking = (id) => {
    setBookings(prev => {
      const updated = prev.map(b => b.id === id ? { ...b, status: 'cancelled' } : b)
      localStorage.setItem('fn_bookings', JSON.stringify(updated))
      return updated
    })
  }

  // ── Saved Pros ─────────────────────────────────────────────────────────────
  const [savedPros, setSavedPros] = useState(() => {
    try { return JSON.parse(localStorage.getItem('fn_saved') || '[]') } catch { return [] }
  })

  const toggleSaved = (pro) => {
    setSavedPros(prev => {
      const exists = prev.find(p => p.id === pro.id)
      const updated = exists ? prev.filter(p => p.id !== pro.id) : [...prev, pro]
      localStorage.setItem('fn_saved', JSON.stringify(updated))
      return updated
    })
  }

  const isSaved = (id) => savedPros.some(p => p.id === id)

  // ── Toast ──────────────────────────────────────────────────────────────────
  const [toasts, setToasts] = useState([])

  const toast = useCallback(({ message, type = 'info', duration = 3500 }) => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, message, type }])
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), duration)
  }, [])

  const removeToast = (id) => setToasts(prev => prev.filter(t => t.id !== id))

  // ── Loading ────────────────────────────────────────────────────────────────
  const [loading, setLoading] = useState(false)

  const value = {
    isDark, toggleTheme,
    user, login, logout,
    bookings, addBooking, cancelBooking,
    savedPros, toggleSaved, isSaved,
    toasts, toast, removeToast,
    loading, setLoading,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export const useApp = () => {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
