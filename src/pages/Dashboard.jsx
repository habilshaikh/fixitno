import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Calendar, Clock, CheckCircle, Zap, ArrowRight, TrendingUp, Users, Star } from 'lucide-react'
import AppLayout from '../components/layout/AppLayout'
import { useApp } from '../context/AppContext'
import { formatDate, getInitials } from '../utils/helpers'
import StarRating from '../components/ui/StarRating'

function StatCard({ icon: Icon, label, value, color, delay: d = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      transition={{ delay: d }}
      className="card flex items-center gap-4"
    >
      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0`}
           style={{ background: `${color}18` }}>
        <Icon size={22} style={{ color }} />
      </div>
      <div>
        <p className="text-2xl font-display font-bold" style={{ color: 'var(--text)' }}>{value}</p>
        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{label}</p>
      </div>
    </motion.div>
  )
}

export default function Dashboard() {
  const { user, bookings, savedPros } = useApp()
  const navigate = useNavigate()

  const upcoming = bookings.filter(b => b.status === 'upcoming').slice(0, 3)
  const past = bookings.filter(b => b.status !== 'upcoming').slice(0, 3)
  const totalBooked = bookings.length

  const greeting = () => {
    const h = new Date().getHours()
    if (h < 12) return 'Good morning'
    if (h < 17) return 'Good afternoon'
    return 'Good evening'
  }

  return (
    <AppLayout>
      <div className="max-w-5xl mx-auto">
        {/* Welcome */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-10 h-10 rounded-full brand-gradient flex items-center justify-center text-white font-bold shadow-glow-sm">
              {getInitials(user?.name)}
            </div>
            <div>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{greeting()},</p>
              <h1 className="font-display text-2xl font-bold" style={{ color: 'var(--text)' }}>
                {user?.name?.split(' ')[0]} 👋
              </h1>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          <StatCard icon={Calendar}    label="Total Bookings"    value={totalBooked}          color="#f97316" delay={0.05} />
          <StatCard icon={Clock}       label="Upcoming"          value={upcoming.length}       color="#60a5fa" delay={0.1} />
          <StatCard icon={CheckCircle} label="Completed"         value={past.length}           color="#4ade80" delay={0.15} />
          <StatCard icon={Star}        label="Saved Pros"        value={savedPros.length}      color="#fbbf24" delay={0.2} />
        </div>

        {/* Quick Actions */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
                    className="mb-10">
          <h2 className="font-display text-lg font-bold mb-4" style={{ color: 'var(--text)' }}>Quick Actions</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { emoji: '⚡', label: 'Electrician', path: '/professionals/electrician' },
              { emoji: '🔧', label: 'Plumber',     path: '/professionals/plumber' },
              { emoji: '✨', label: 'Cleaner',     path: '/professionals/cleaner' },
              { emoji: '🪚', label: 'Carpenter',   path: '/professionals/carpenter' },
            ].map(({ emoji, label, path }) => (
              <button key={label} onClick={() => navigate(path)}
                      className="card text-center py-5 hover:border-brand-500/30 group cursor-pointer">
                <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">{emoji}</div>
                <p className="text-sm font-semibold" style={{ color: 'var(--text)' }}>{label}</p>
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upcoming bookings */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-lg font-bold" style={{ color: 'var(--text)' }}>Upcoming</h2>
              <button onClick={() => navigate('/bookings')}
                      className="text-xs text-brand-400 hover:text-brand-300 flex items-center gap-1">
                View all <ArrowRight size={12} />
              </button>
            </div>

            {upcoming.length === 0 ? (
              <div className="card text-center py-10">
                <div className="text-4xl mb-3">📅</div>
                <p className="font-semibold text-sm" style={{ color: 'var(--text)' }}>No upcoming bookings</p>
                <p className="text-xs mt-1 mb-4" style={{ color: 'var(--text-muted)' }}>Ready to book your first pro?</p>
                <button onClick={() => navigate('/services')} className="btn-primary text-sm px-4 py-2 mx-auto">
                  Book a Pro <ArrowRight size={14} />
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {upcoming.map(b => (
                  <div key={b.id} className="card flex items-center gap-3">
                    <img src={b.pro.avatar} alt={b.pro.name}
                         className="w-10 h-10 rounded-xl" style={{ background: 'rgba(249,115,22,0.1)' }} />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm truncate" style={{ color: 'var(--text)' }}>{b.pro.name}</p>
                      <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                        {b.service.label} · {formatDate(b.date)} at {b.time}
                      </p>
                    </div>
                    {b.emergency && <span className="badge badge-red text-[10px] shrink-0">🚨 Urgent</span>}
                    <span className="badge badge-green text-[10px] shrink-0">Upcoming</span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Saved pros */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-lg font-bold" style={{ color: 'var(--text)' }}>Saved Pros</h2>
              <button onClick={() => navigate('/saved')}
                      className="text-xs text-brand-400 hover:text-brand-300 flex items-center gap-1">
                View all <ArrowRight size={12} />
              </button>
            </div>

            {savedPros.length === 0 ? (
              <div className="card text-center py-10">
                <div className="text-4xl mb-3">❤️</div>
                <p className="font-semibold text-sm" style={{ color: 'var(--text)' }}>No saved professionals</p>
                <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                  Tap the heart icon on any pro to save them for quick rebooking.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {savedPros.slice(0, 3).map(p => (
                  <div key={p.id} className="card flex items-center gap-3">
                    <img src={p.avatar} alt={p.name}
                         className="w-10 h-10 rounded-xl" style={{ background: 'rgba(249,115,22,0.1)' }} />
                    <div className="flex-1">
                      <p className="font-semibold text-sm" style={{ color: 'var(--text)' }}>{p.name}</p>
                      <StarRating rating={p.rating} size={11} />
                    </div>
                    <button
                      onClick={() => navigate(`/book/${p.service}/${p.id}`)}
                      className="text-xs text-brand-400 hover:text-brand-300 flex items-center gap-1 font-medium"
                    >
                      Book <ArrowRight size={12} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </div>

        {/* CTA banner */}
        {totalBooked === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
            className="mt-10 card p-8 text-center"
            style={{ background: 'linear-gradient(135deg, rgba(249,115,22,0.1), rgba(251,191,36,0.05))' }}
          >
            <Zap size={36} className="text-brand-400 mx-auto mb-4 animate-pulse" />
            <h2 className="font-display text-2xl font-bold mb-2 text-gradient">Book Your First Pro</h2>
            <p className="mb-6 text-sm" style={{ color: 'var(--text-muted)' }}>
              Trusted professionals at your doorstep in under 30 minutes.
            </p>
            <button onClick={() => navigate('/services')} className="btn-primary mx-auto">
              Explore Services <ArrowRight size={16} />
            </button>
          </motion.div>
        )}
      </div>
    </AppLayout>
  )
}
