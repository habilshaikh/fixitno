import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Eye, EyeOff, Zap, ArrowLeft } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { validateEmail, delay } from '../utils/helpers'
import { ButtonLoader } from '../components/ui/Loader'

export default function Login() {
  const { login, toast } = useApp()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)

  const set = (k) => (e) => {
    setForm(p => ({ ...p, [k]: e.target.value }))
    setErrors(p => ({ ...p, [k]: '' }))
  }

  const validate = () => {
    const e = {}
    if (!form.email) e.email = 'Email is required'
    else if (!validateEmail(form.email)) e.email = 'Invalid email address'
    if (!form.password) e.password = 'Password is required'
    else if (form.password.length < 6) e.password = 'Minimum 6 characters'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async () => {
    if (!validate()) return
    setLoading(true)
    await delay(1200)

    // Load from localStorage or create
    const users = JSON.parse(localStorage.getItem('fn_users') || '[]')
    const found = users.find(u => u.email === form.email)
    if (!found) {
      setErrors({ email: 'No account found with this email' })
      setLoading(false)
      return
    }
    if (found.password !== form.password) {
      setErrors({ password: 'Incorrect password' })
      setLoading(false)
      return
    }

    login(found)
    toast({ message: `Welcome back, ${found.name}! 👋`, type: 'success' })
    navigate('/dashboard')
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 noise-bg"
         style={{ background: 'var(--bg)' }}>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full opacity-10 blur-3xl"
             style={{ background: 'radial-gradient(circle, #f97316, transparent)' }} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md"
      >
        {/* Back */}
        <Link to="/" className="inline-flex items-center gap-2 text-sm mb-8 hover:opacity-70 transition-opacity"
              style={{ color: 'var(--text-muted)' }}>
          <ArrowLeft size={16} /> Back to home
        </Link>

        <div className="card p-8">
          {/* Logo */}
          <div className="flex items-center gap-2 mb-8">
            <div className="w-8 h-8 rounded-lg brand-gradient flex items-center justify-center shadow-glow-sm">
              <Zap size={16} className="text-white" />
            </div>
            <span className="font-display text-lg font-bold text-gradient">FixitNow</span>
          </div>

          <h1 className="font-display text-3xl font-bold mb-2" style={{ color: 'var(--text)' }}>
            Welcome back
          </h1>
          <p className="text-sm mb-8" style={{ color: 'var(--text-muted)' }}>
            Sign in to book your trusted local pros.
          </p>

          <div className="space-y-4">
            {/* Email */}
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider mb-2 block"
                     style={{ color: 'var(--text-muted)' }}>Email</label>
              <input
                type="email"
                value={form.email}
                onChange={set('email')}
                placeholder="you@example.com"
                className="input-field"
                onKeyDown={e => e.key === 'Enter' && handleSubmit()}
              />
              {errors.email && <p className="text-xs text-red-400 mt-1.5">{errors.email}</p>}
            </div>

            {/* Password */}
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider mb-2 block"
                     style={{ color: 'var(--text-muted)' }}>Password</label>
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'}
                  value={form.password}
                  onChange={set('password')}
                  placeholder="••••••••"
                  className="input-field pr-10"
                  onKeyDown={e => e.key === 'Enter' && handleSubmit()}
                />
                <button
                  onClick={() => setShowPw(p => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && <p className="text-xs text-red-400 mt-1.5">{errors.password}</p>}
            </div>

            {/* Demo hint */}
            <div className="rounded-xl p-3 text-xs" style={{ background: 'rgba(249,115,22,0.06)', color: 'var(--text-muted)' }}>
              💡 <strong>Demo:</strong> Sign up first to create an account, then log in.
            </div>

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="btn-primary w-full justify-center py-3.5 text-base mt-2"
            >
              {loading ? <ButtonLoader /> : 'Sign In'}
            </button>
          </div>

          <p className="text-sm text-center mt-6" style={{ color: 'var(--text-muted)' }}>
            Don't have an account?{' '}
            <Link to="/signup" className="font-semibold text-brand-400 hover:text-brand-300 transition-colors">
              Sign up free
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  )
}
