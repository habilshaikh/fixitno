import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import AppLayout from '../components/layout/AppLayout'
import { SERVICES } from '../utils/data'

export default function Services() {
  const navigate = useNavigate()

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <h1 className="font-display text-4xl font-bold mb-3" style={{ color: 'var(--text)' }}>
            What do you need fixed?
          </h1>
          <p style={{ color: 'var(--text-muted)' }}>
            Choose a service category to find available professionals near you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(`/professionals/${s.id}`)}
              className={`card cursor-pointer border bg-gradient-to-br ${s.color} ${s.borderColor}
                          group relative overflow-hidden p-6`}
            >
              {/* Arrow */}
              <div className="absolute top-5 right-5 opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowRight size={18} style={{ color: s.accent }} />
              </div>

              <div className="flex items-start gap-4">
                <div className="text-5xl group-hover:scale-110 transition-transform duration-200">
                  {s.emoji}
                </div>
                <div className="flex-1">
                  <h2 className="font-display text-2xl font-bold mb-1" style={{ color: 'var(--text)' }}>
                    {s.label}
                  </h2>
                  <p className="text-sm mb-4" style={{ color: 'var(--text-muted)' }}>{s.description}</p>
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="badge badge-green">⚡ {s.avgTime} avg response</span>
                    <span className="text-sm font-semibold" style={{ color: s.accent }}>from {s.avgPrice}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Emergency banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 p-5 rounded-2xl border border-red-500/30 flex items-center gap-4"
          style={{ background: 'rgba(239,68,68,0.06)' }}
        >
          <div className="text-3xl animate-bounce">🚨</div>
          <div>
            <h3 className="font-display font-bold" style={{ color: 'var(--text)' }}>Emergency Service</h3>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              Need urgent help? Toggle the emergency option during booking for priority dispatch under 15 minutes.
            </p>
          </div>
        </motion.div>
      </div>
    </AppLayout>
  )
}
