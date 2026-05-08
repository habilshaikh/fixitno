import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Eye, EyeOff, Zap, ArrowLeft, CheckCircle } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { validateEmail, validatePhone, delay } from '../utils/helpers'
import { ButtonLoader } from '../components/ui/Loader'

const PERKS = ['Free first booking consultation', 'Verified professionals only', 'Your data stays yours — always']

export default function Signup() {
  const { login, toast } = useApp()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '', consent: false })
  const [errors, setErrors] = useState({})
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)

  const set = (k) => (e) => {
    const val = k === 'consent' ? e.target.checked : e.target.value
    setForm(p => ({ ...p, [k]: val }))
    setErrors(p => ({ ...p, [k]: '' }))
  }

  const validate = () => {
    const e = {}
    if (!form.name.trim() || form.name.trim().length < 2) e.name = 'Enter your full name'
    if (!form.email) e.email = 'Email is required'
    else if (!validateEmail(form.email)) e.email = 'Invalid email'
    if (!form.phone) e.phone = 'Phone is required'
    else if (!validatePhone(form.phone)) e.phone = 'Enter valid 10-digit Indian mobile number'
    if (!form.password) e.password = 'Password is required'
    else if (form.password.length < 6) e.password = 'Minimum 6 characters'
    if (form.confirm !== form.password) e.confirm = 'Passwords do not match'
    if (!form.consent) e.consent = 'You must agree to continue'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async () => {
    if (!validate()) return
    setLoading(true)
    await delay(1400)

    const users = JSON.parse(localStorage.getItem('fn_users') || '[]')
    if (users.find(u => u.email === form.email)) {
      setErrors({ email: 'Account already exists with this email' })
      setLoading(false)
      return
    }

    const newUser = { name: form.name.trim(), email: form.email, phone: form.phone, password: form.password }
    localStorage.setItem('fn_users', JSON.stringify([...users, newUser]))
    login(newUser)
    toast({ message: `Welcome to FixitNow, ${newUser.name}! 🎉`, type: 'success' })
    navigate('/dashboard')
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 noise-bg"
         style={{ background: 'var(--bg)' }}>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl"
             style={{ background: 'radial-gradient(circle, #f97316, transparent)' }} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md"
      >
        <Link to="/" className="inline-flex items-center gap-2 text-sm mb-8 hover:opacity-70 transition-opacity"
              style={{ color: 'var(--text-muted)' }}>
          <ArrowLeft size={16} /> Back to home
        </Link>

        <div className="card p-8">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 rounded-lg brand-gradient flex items-center justify-center shadow-glow-sm">
              <Zap size={16} className="text-white" />
            </div>
            <span className="font-display text-lg font-bold text-gradient">FixitNow</span>
          </div>

          <h1 className="font-display text-3xl font-bold mb-1" style={{ color: 'var(--text)' }}>
            Create account
          </h1>
          <p className="text-sm mb-2" style={{ color: 'var(--text-muted)' }}>
            Join 1.2 lakh+ happy customers today.
          </p>

          {/* Perks */}
          <div className="flex flex-col gap-1 mb-6">
            {PERKS.map(p => (
              <div key={p} className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                <CheckCircle size={13} className="text-green-400 shrink-0" /> {p}
              </div>
            ))}
          </div>

          <div className="space-y-4">
            {/* Name */}
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider mb-2 block"
                     style={{ color: 'var(--text-muted)' }}>Full Name</label>
              <input type="text" value={form.name} onChange={set('name')}
                     placeholder="Arjun Mehta" className="input-field" />
              {errors.name && <p className="text-xs text-red-400 mt-1.5">{errors.name}</p>}
            </div>

            {/* Email */}
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider mb-2 block"
                     style={{ color: 'var(--text-muted)' }}>Email</label>
              <input type="email" value={form.email} onChange={set('email')}
                     placeholder="you@example.com" className="input-field" />
              {errors.email && <p className="text-xs text-red-400 mt-1.5">{errors.email}</p>}
            </div>

            {/* Phone */}
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider mb-2 block"
                     style={{ color: 'var(--text-muted)' }}>Mobile Number</label>
              <input type="tel" value={form.phone} onChange={set('phone')}
                     placeholder="9876543210" className="input-field" maxLength={10} />
              {errors.phone && <p className="text-xs text-red-400 mt-1.5">{errors.phone}</p>}
            </div>

            {/* Password */}
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider mb-2 block"
                     style={{ color: 'var(--text-muted)' }}>Password</label>
              <div className="relative">
                <input type={showPw ? 'text' : 'password'} value={form.password} onChange={set('password')}
                       placeholder="Min. 6 characters" className="input-field pr-10" />
                <button onClick={() => setShowPw(p => !p)}
                        className="absolute right-3 top-1/2 -translate-y-1/2"
                        style={{ color: 'var(--text-muted)' }}>
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && <p className="text-xs text-red-400 mt-1.5">{errors.password}</p>}
            </div>

            {/* Confirm */}
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider mb-2 block"
                     style={{ color: 'var(--text-muted)' }}>Confirm Password</label>
              <input type={showPw ? 'text' : 'password'} value={form.confirm} onChange={set('confirm')}
                     placeholder="Repeat password" className="input-field" />
              {errors.confirm && <p className="text-xs text-red-400 mt-1.5">{errors.confirm}</p>}
            </div>

            {/* Consent */}
            <label className="flex items-start gap-3 cursor-pointer">
              <input type="checkbox" checked={form.consent} onChange={set('consent')}
                     className="mt-0.5 accent-orange-500" />
              <span className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                I agree to FixitNow's{' '}
                <span className="text-brand-400">Terms of Service</span> and{' '}
                <span className="text-brand-400">Privacy Policy</span>.
                Your data is stored locally only and is never sold.
              </span>
            </label>
            {errors.consent && <p className="text-xs text-red-400">{errors.consent}</p>}

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="btn-primary w-full justify-center py-3.5 text-base"
            >
              {loading ? <ButtonLoader /> : 'Create Free Account'}
            </button>
          </div>

          <p className="text-sm text-center mt-6" style={{ color: 'var(--text-muted)' }}>
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-brand-400 hover:text-brand-300 transition-colors">
              Sign in
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  )
}
