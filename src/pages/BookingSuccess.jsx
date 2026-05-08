import React, { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCircle, Clock, MapPin, Calendar, ArrowRight, LayoutDashboard } from 'lucide-react'
import AppLayout from '../components/layout/AppLayout'
import { formatDate } from '../utils/helpers'
import StarRating from '../components/ui/StarRating'

export default function BookingSuccess() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const booking = state?.booking

  useEffect(() => {
    if (!booking) navigate('/services')
  }, [booking])

  if (!booking) return null

  return (
    <AppLayout>
      <div className="max-w-lg mx-auto text-center">
        {/* Animated check */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.1 }}
          className="w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center shadow-glow"
          style={{ background: 'linear-gradient(135deg, #22c55e, #16a34a)' }}
        >
          <CheckCircle size={48} className="text-white" />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <h1 className="font-display text-4xl font-bold mb-3 text-gradient">Booking Confirmed!</h1>
          <p className="mb-8" style={{ color: 'var(--text-muted)' }}>
            Your professional is on the way. Sit tight!
          </p>
        </motion.div>

        {/* ETA Banner */}
        {booking.emergency && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="mb-6 p-4 rounded-2xl border border-red-500/30 animate-pulse"
            style={{ background: 'rgba(239,68,68,0.08)' }}
          >
            <p className="text-red-400 font-semibold text-sm">🚨 Emergency Service — Priority Dispatch Active</p>
            <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>Estimated arrival: {booking.eta}</p>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="card p-6 text-left mb-6"
        >
          {/* Pro info */}
          <div className="flex items-center gap-3 pb-4 mb-4" style={{ borderBottom: '1px solid var(--border)' }}>
            <img src={booking.pro.avatar} alt={booking.pro.name}
                 className="w-12 h-12 rounded-2xl" style={{ background: 'rgba(249,115,22,0.1)' }} />
            <div>
              <p className="font-display font-semibold" style={{ color: 'var(--text)' }}>{booking.pro.name}</p>
              <StarRating rating={booking.pro.rating} size={12} />
            </div>
            <span className="ml-auto badge badge-green">En Route</span>
          </div>

          {/* Details */}
          <div className="space-y-3">
            {[
              { icon: Clock,    label: 'ETA',     value: booking.eta },
              { icon: Calendar, label: 'Date',    value: `${formatDate(booking.date)} at ${booking.time}` },
              { icon: MapPin,   label: 'Address', value: booking.address },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                     style={{ background: 'rgba(249,115,22,0.1)' }}>
                  <Icon size={15} className="text-brand-400" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider"
                     style={{ color: 'var(--text-muted)' }}>{label}</p>
                  <p className="text-sm" style={{ color: 'var(--text)' }}>{value}</p>
                </div>
              </div>
            ))}

            {booking.notes && (
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                     style={{ background: 'rgba(249,115,22,0.1)' }}>
                  <span className="text-sm">📝</span>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>Notes</p>
                  <p className="text-sm" style={{ color: 'var(--text)' }}>{booking.notes}</p>
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Booking ID */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
                    className="text-xs mb-8" style={{ color: 'var(--text-muted)' }}>
          Booking ID: <span className="font-mono text-brand-400">FXN-{booking.id}</span>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-3"
        >
          <button onClick={() => navigate('/dashboard')} className="btn-primary flex-1 justify-center py-3.5">
            <LayoutDashboard size={18} /> Go to Dashboard
          </button>
          <button onClick={() => navigate('/services')} className="btn-ghost flex-1 justify-center py-3.5">
            Book Another <ArrowRight size={18} />
          </button>
        </motion.div>
      </div>
    </AppLayout>
  )
}
