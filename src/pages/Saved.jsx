import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, ArrowRight } from 'lucide-react'
import AppLayout from '../components/layout/AppLayout'
import ProCard from '../components/booking/ProCard'
import { useApp } from '../context/AppContext'

export default function Saved() {
  const { savedPros } = useApp()
  const navigate = useNavigate()

  return (
    <AppLayout>
      <div className="max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Heart size={28} className="text-red-400" fill="currentColor" />
            <h1 className="font-display text-4xl font-bold" style={{ color: 'var(--text)' }}>Saved Pros</h1>
          </div>
          <p style={{ color: 'var(--text-muted)' }}>
            {savedPros.length} professional{savedPros.length !== 1 ? 's' : ''} saved for quick rebooking
          </p>
        </motion.div>

        {savedPros.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-24">
            <div className="text-6xl mb-5">💔</div>
            <h3 className="font-display text-2xl font-bold mb-3" style={{ color: 'var(--text)' }}>
              No saved professionals yet
            </h3>
            <p className="mb-8" style={{ color: 'var(--text-muted)' }}>
              Tap the ❤️ icon on any professional card to save them here for quick rebooking.
            </p>
            <button onClick={() => navigate('/services')} className="btn-primary mx-auto">
              Find Professionals <ArrowRight size={16} />
            </button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {savedPros.map((pro, i) => (
              <ProCard
                key={pro.id}
                pro={pro}
                index={i}
                onBook={(p) => navigate(`/book/${p.service}/${p.id}`)}
              />
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  )
}
