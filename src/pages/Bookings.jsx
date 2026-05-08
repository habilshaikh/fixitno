import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { X, ArrowRight } from 'lucide-react'
import AppLayout from '../components/layout/AppLayout'
import { useApp } from '../context/AppContext'
import { formatDate } from '../utils/helpers'
import StarRating from '../components/ui/StarRating'

const TABS = ['All', 'Upcoming', 'Completed', 'Cancelled']

export default function Bookings() {
  const { bookings, cancelBooking, toast } = useApp()
  const navigate = useNavigate()
  const [tab, setTab] = useState('All')

  const filtered = bookings.filter(b => {
    if (tab === 'All') return true
    if (tab === 'Upcoming') return b.status === 'upcoming'
    if (tab === 'Completed') return b.status === 'completed'
    if (tab === 'Cancelled') return b.status === 'cancelled'
    return true
  })

  const handleCancel = (id) => {
    cancelBooking(id)
    toast({ message: 'Booking cancelled.', type: 'warning' })
  }

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="font-display text-4xl font-bold mb-2" style={{ color: 'var(--text)' }}>My Bookings</h1>
          <p style={{ color: 'var(--text-muted)' }}>{bookings.length} total booking{bookings.length !== 1 ? 's' : ''}</p>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
          {TABS.map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all shrink-0
                          ${tab === t
                            ? 'bg-brand-500/15 text-brand-400 border border-brand-500/25'
                            : 'border hover:bg-white/5'}`}
              style={tab !== t ? { borderColor: 'var(--border)', color: 'var(--text-muted)' } : {}}
            >
              {t}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
            <div className="text-5xl mb-4">📋</div>
            <h3 className="font-display text-xl font-bold mb-2" style={{ color: 'var(--text)' }}>No bookings here</h3>
            <p className="mb-6" style={{ color: 'var(--text-muted)' }}>
              {tab === 'All' ? "You haven't made any bookings yet." : `No ${tab.toLowerCase()} bookings.`}
            </p>
            <button onClick={() => navigate('/services')} className="btn-primary mx-auto">
              Book a Pro <ArrowRight size={16} />
            </button>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {filtered.map((b, i) => (
              <motion.div
                key={b.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="card"
              >
                <div className="flex items-start gap-4">
                  <img src={b.pro.avatar} alt={b.pro.name}
                       className="w-12 h-12 rounded-2xl shrink-0" style={{ background: 'rgba(249,115,22,0.1)' }} />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-display font-semibold" style={{ color: 'var(--text)' }}>{b.pro.name}</p>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                            {b.service?.label}
                          </span>
                          <StarRating rating={b.pro.rating} size={11} />
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {b.emergency && <span className="badge badge-red text-[10px]">🚨 Urgent</span>}
                        <span className={`badge text-[10px] ${
                          b.status === 'upcoming' ? 'badge-green' :
                          b.status === 'cancelled' ? 'badge-red' : 'badge-orange'
                        }`}>
                          {b.status.charAt(0).toUpperCase() + b.status.slice(1)}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 mt-3">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-wider"
                           style={{ color: 'var(--text-muted)' }}>Date & Time</p>
                        <p className="text-xs" style={{ color: 'var(--text)' }}>
                          {formatDate(b.date)} at {b.time}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-wider"
                           style={{ color: 'var(--text-muted)' }}>Rate</p>
                        <p className="text-xs font-semibold text-gradient">{b.pro.price}</p>
                      </div>
                    </div>

                    {b.address && (
                      <p className="text-xs mt-2 truncate" style={{ color: 'var(--text-muted)' }}>
                        📍 {b.address}
                      </p>
                    )}

                    <div className="flex items-center gap-3 mt-4">
                      <p className="text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>
                        FXN-{b.id}
                      </p>
                      {b.status === 'upcoming' && (
                        <button
                          onClick={() => handleCancel(b.id)}
                          className="ml-auto flex items-center gap-1 text-xs text-red-400 hover:text-red-300 transition-colors"
                        >
                          <X size={12} /> Cancel
                        </button>
                      )}
                      {b.status === 'cancelled' || b.status === 'upcoming' ? null : (
                        <button
                          onClick={() => navigate(`/book/${b.service?.id}/${b.pro.id}`)}
                          className="ml-auto flex items-center gap-1 text-xs text-brand-400 hover:text-brand-300 transition-colors"
                        >
                          Rebook <ArrowRight size={12} />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  )
}
