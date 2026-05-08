import React from 'react'
import { motion } from 'framer-motion'
import { Star, Clock, Shield, Heart, Zap } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import StarRating from '../ui/StarRating'

export default function ProCard({ pro, onBook, index = 0 }) {
  const { toggleSaved, isSaved } = useApp()
  const saved = isSaved(pro.id)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.06 }}
      className="card group relative overflow-hidden cursor-pointer"
    >
      {/* Hover glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500
                      bg-gradient-to-br from-brand-500/5 to-transparent pointer-events-none" />

      {/* Top Row */}
      <div className="flex items-start gap-3 mb-4">
        <div className="relative">
          <img
            src={pro.avatar}
            alt={pro.name}
            className="w-14 h-14 rounded-2xl object-cover"
            style={{ background: 'rgba(249,115,22,0.1)' }}
          />
          <span className={`absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full border-2 shadow-sm
                            ${pro.available ? 'bg-green-400' : 'bg-gray-500'}`}
                style={{ borderColor: 'var(--bg-card)' }} />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-display font-semibold text-base" style={{ color: 'var(--text)' }}>
                {pro.name}
              </h3>
              {pro.badge && (
                <span className="badge badge-orange text-[10px] mt-0.5">
                  <Shield size={10} /> {pro.badge}
                </span>
              )}
            </div>
            <button
              onClick={(e) => { e.stopPropagation(); toggleSaved(pro) }}
              className={`p-1.5 rounded-lg transition-all ${saved ? 'text-red-400' : 'text-[var(--text-muted)] hover:text-red-400'}`}
            >
              <Heart size={16} fill={saved ? 'currentColor' : 'none'} />
            </button>
          </div>

          <div className="flex items-center gap-1 mt-1">
            <StarRating rating={pro.rating} size={12} />
            <span className="text-xs font-semibold" style={{ color: 'var(--text)' }}>{pro.rating}</span>
            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>({pro.reviews})</span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        {[
          { icon: Clock, label: `${pro.experience} yrs` },
          { icon: Star,  label: pro.price },
          { icon: Zap,   label: pro.available ? 'Available' : 'Busy' },
        ].map(({ icon: Icon, label }) => (
          <div key={label} className="flex flex-col items-center gap-1 py-2 px-1 rounded-xl"
               style={{ background: 'rgba(255,255,255,0.03)' }}>
            <Icon size={13} className="text-brand-400" />
            <span className="text-[11px] font-medium text-center leading-tight" style={{ color: 'var(--text-muted)' }}>{label}</span>
          </div>
        ))}
      </div>

      {/* Skills */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {pro.skills.map(s => (
          <span key={s} className="text-[10px] px-2 py-0.5 rounded-full"
                style={{ background: 'rgba(249,115,22,0.08)', color: '#fb923c' }}>
            {s}
          </span>
        ))}
      </div>

      {/* Book Button */}
      <button
        onClick={() => onBook(pro)}
        disabled={!pro.available}
        className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-all duration-200
                    ${pro.available
                      ? 'btn-primary justify-center'
                      : 'opacity-40 cursor-not-allowed border'}`}
        style={!pro.available ? { border: '1px solid var(--border)', color: 'var(--text-muted)' } : {}}
      >
        {pro.available ? 'Book Now' : 'Currently Unavailable'}
      </button>
    </motion.div>
  )
}
