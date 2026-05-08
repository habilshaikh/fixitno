import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  User, Shield, Eye, Lock, Trash2, Download,
  Bell, Moon, Sun, ChevronDown, ChevronRight,
  CheckCircle, AlertCircle, Heart, Globe, Database, Sliders,
} from 'lucide-react'
import AppLayout from '../components/layout/AppLayout'
import { useApp } from '../context/AppContext'
import { getInitials } from '../utils/helpers'

function Section({ title, icon: Icon, children, delay: d = 0 }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: d }}
                className="card mb-5">
      <div className="flex items-center gap-3 pb-4 mb-5" style={{ borderBottom: '1px solid var(--border)' }}>
        <div className="w-9 h-9 rounded-xl flex items-center justify-center"
             style={{ background: 'rgba(249,115,22,0.1)' }}>
          <Icon size={18} className="text-brand-400" />
        </div>
        <h2 className="font-display text-lg font-bold" style={{ color: 'var(--text)' }}>{title}</h2>
      </div>
      {children}
    </motion.div>
  )
}

function ToggleRow({ label, desc, checked, onChange }) {
  return (
    <div className="flex items-start justify-between gap-4 py-3"
         style={{ borderBottom: '1px solid var(--border)' }}>
      <div>
        <p className="text-sm font-medium" style={{ color: 'var(--text)' }}>{label}</p>
        {desc && <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{desc}</p>}
      </div>
      <button
        onClick={() => onChange(!checked)}
        className={`relative w-11 h-6 rounded-full transition-all duration-200 shrink-0 mt-0.5
                    ${checked ? 'bg-brand-500' : 'bg-white/10'}`}
      >
        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all duration-200
                         ${checked ? 'left-6' : 'left-1'}`} />
      </button>
    </div>
  )
}

function EthicsItem({ icon: Icon, color, title, body }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="py-3" style={{ borderBottom: '1px solid var(--border)' }}>
      <button className="w-full flex items-center gap-3 text-left" onClick={() => setOpen(p => !p)}>
        <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
             style={{ background: `${color}18` }}>
          <Icon size={16} style={{ color }} />
        </div>
        <p className="flex-1 font-medium text-sm" style={{ color: 'var(--text)' }}>{title}</p>
        {open ? <ChevronDown size={15} style={{ color: 'var(--text-muted)' }} />
               : <ChevronRight size={15} style={{ color: 'var(--text-muted)' }} />}
      </button>
      {open && (
        <motion.p
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="text-sm leading-relaxed mt-3 ml-11"
          style={{ color: 'var(--text-muted)' }}
        >
          {body}
        </motion.p>
      )}
    </div>
  )
}

export default function Settings() {
  const { user, isDark, toggleTheme, toast } = useApp()
  const [prefs, setPrefs] = useState({
    notifications: true,
    emailUpdates: false,
    emergencyAlerts: true,
    analyticsConsent: false,
    locationConsent: true,
  })

  const toggle = (key) => (val) => {
    setPrefs(p => ({ ...p, [key]: val }))
    toast({ message: 'Preference updated.', type: 'success', duration: 2000 })
  }

  const clearData = (key, label) => {
    localStorage.removeItem(key)
    toast({ message: `${label} cleared from this device.`, type: 'warning' })
  }

  const exportData = () => {
    const data = {
      user: JSON.parse(localStorage.getItem('fn_user') || 'null'),
      bookings: JSON.parse(localStorage.getItem('fn_bookings') || '[]'),
      saved: JSON.parse(localStorage.getItem('fn_saved') || '[]'),
      exportedAt: new Date().toISOString(),
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'fixitnow-my-data.json'
    a.click()
    URL.revokeObjectURL(url)
    toast({ message: 'Your data has been downloaded.', type: 'success' })
  }

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="font-display text-4xl font-bold mb-2" style={{ color: 'var(--text)' }}>Settings</h1>
          <p style={{ color: 'var(--text-muted)' }}>Manage your profile, preferences, and privacy.</p>
        </motion.div>

        {/* Profile */}
        <Section title="Your Profile" icon={User} delay={0.05}>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl brand-gradient flex items-center justify-center
                            text-white text-xl font-bold shadow-glow-sm">
              {getInitials(user?.name)}
            </div>
            <div>
              <p className="font-display font-bold text-lg" style={{ color: 'var(--text)' }}>{user?.name}</p>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{user?.email}</p>
              {user?.phone && <p className="text-sm" style={{ color: 'var(--text-muted)' }}>📱 {user.phone}</p>}
            </div>
          </div>
        </Section>

        {/* Appearance */}
        <Section title="Appearance" icon={isDark ? Moon : Sun} delay={0.1}>
          <ToggleRow
            label={isDark ? 'Dark Mode' : 'Light Mode'}
            desc="Toggle between dark and light interface themes."
            checked={isDark}
            onChange={toggleTheme}
          />
        </Section>

        {/* Notifications */}
        <Section title="Notifications" icon={Bell} delay={0.15}>
          <ToggleRow label="Push Notifications" desc="Booking confirmations and status updates."
                     checked={prefs.notifications} onChange={toggle('notifications')} />
          <ToggleRow label="Email Updates" desc="Receive booking summaries via email."
                     checked={prefs.emailUpdates} onChange={toggle('emailUpdates')} />
          <ToggleRow label="Emergency Alerts" desc="Immediate alerts for emergency service bookings."
                     checked={prefs.emergencyAlerts} onChange={toggle('emergencyAlerts')} />
        </Section>

        {/* Privacy & Consent */}
        <Section title="Privacy & Consent" icon={Shield} delay={0.2}>
          <div className="p-4 rounded-xl mb-4"
               style={{ background: 'rgba(249,115,22,0.06)', border: '1px solid rgba(249,115,22,0.15)' }}>
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle size={16} className="text-green-400" />
              <p className="font-semibold text-sm" style={{ color: 'var(--text)' }}>
                Your data stays on this device
              </p>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              FixitNow uses your browser's LocalStorage only. No server receives your personal information,
              booking history, or address. You have full control to view, export, or delete everything below.
            </p>
          </div>

          <ToggleRow label="Analytics Consent" desc="Allow anonymous usage analytics to improve the app. No personal data is included."
                     checked={prefs.analyticsConsent} onChange={toggle('analyticsConsent')} />
          <ToggleRow label="Location Access" desc="Allow approximate location for finding nearby professionals. Never shared externally."
                     checked={prefs.locationConsent} onChange={toggle('locationConsent')} />
        </Section>

        {/* Data Control */}
        <Section title="Your Data" icon={Database} delay={0.25}>
          <div className="space-y-3">
            <button onClick={exportData}
                    className="w-full flex items-center gap-3 p-4 rounded-xl border text-left
                               hover:border-brand-500/30 hover:bg-brand-500/05 transition-all"
                    style={{ border: '1px solid var(--border)' }}>
              <Download size={18} className="text-brand-400 shrink-0" />
              <div>
                <p className="font-semibold text-sm" style={{ color: 'var(--text)' }}>Export My Data</p>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  Download all your bookings, profile, and saved pros as JSON.
                </p>
              </div>
            </button>

            <button onClick={() => clearData('fn_bookings', 'Booking history')}
                    className="w-full flex items-center gap-3 p-4 rounded-xl border text-left
                               hover:border-yellow-500/30 hover:bg-yellow-500/05 transition-all"
                    style={{ border: '1px solid var(--border)' }}>
              <Trash2 size={18} className="text-yellow-400 shrink-0" />
              <div>
                <p className="font-semibold text-sm" style={{ color: 'var(--text)' }}>Clear Booking History</p>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  Permanently delete all booking records from this device.
                </p>
              </div>
            </button>

            <button onClick={() => clearData('fn_saved', 'Saved professionals')}
                    className="w-full flex items-center gap-3 p-4 rounded-xl border text-left
                               hover:border-red-500/30 hover:bg-red-500/05 transition-all"
                    style={{ border: '1px solid var(--border)' }}>
              <Heart size={18} className="text-red-400 shrink-0" />
              <div>
                <p className="font-semibold text-sm" style={{ color: 'var(--text)' }}>Clear Saved Professionals</p>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  Remove all professionals you've saved.
                </p>
              </div>
            </button>
          </div>
        </Section>

        {/* Ethics Accordion */}
        <Section title="Ethics & Transparency" icon={Eye} delay={0.3}>
          <p className="text-sm mb-4 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            FixitNow is built on a foundation of trust, transparency, and respect for your digital rights.
            Tap each principle to learn more.
          </p>
          {[
            {
              icon: Lock, color: '#4ade80', title: 'Data Minimisation',
              body: 'We only collect data that is strictly necessary for booking a service. We do not request permissions beyond what\'s needed, and we never store payment information. Your name, email, and phone are stored locally on your device only.'
            },
            {
              icon: Shield, color: '#60a5fa', title: 'Explicit Consent',
              body: 'Every data-related feature requires your explicit opt-in. We ask for consent before enabling location access, analytics, or email notifications. You can revoke any consent at any time from this settings page — no dark patterns, no buried toggles.'
            },
            {
              icon: Eye, color: '#fbbf24', title: 'Full Transparency',
              body: 'FixitNow has no hidden data collection. There are no third-party trackers, no advertising SDKs, and no data brokers. What you see is what exists. We maintain a human-readable privacy policy with zero legalese obfuscation.'
            },
            {
              icon: Globe, color: '#f97316', title: 'No Data Selling — Ever',
              body: 'Your data is not a product. We do not sell, rent, loan, or share your personal information with any advertiser, data broker, or third party. This is not conditional on jurisdiction or regulation — it is our founding commitment.'
            },
            {
              icon: Sliders, color: '#c084fc', title: 'User Control & Portability',
              body: 'You have the right to access, export, correct, and delete any data associated with your account at any time. Use the "Export My Data" button above to download a copy. Use the delete options to permanently remove your records. No waiting periods, no admin approval required.'
            },
            {
              icon: Heart, color: '#f43f5e', title: 'Fair Treatment of Professionals',
              body: 'FixitNow is committed to fair and ethical treatment of every service professional on the platform. Our rating system is transparent, dispute resolution is human-reviewed, and professionals are paid fairly without hidden deductions. We do not engage in algorithmic suppression of workers.'
            },
          ].map(item => <EthicsItem key={item.title} {...item} />)}

          <div className="flex items-center gap-2 mt-4 pt-2">
            <AlertCircle size={14} className="text-brand-400 shrink-0" />
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              Questions? Email <span className="text-brand-400">ethics@fixitnow.in</span>. We respond within 48 hours.
            </p>
          </div>
        </Section>

        {/* App Info */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
                    className="text-center py-6">
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            FixitNow v1.0.0 · Built as a university MVP project · All data stored locally
          </p>
          <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
            Made with ❤️ in India · React + Vite + Tailwind
          </p>
        </motion.div>
      </div>
    </AppLayout>
  )
}
