import React, { useState, useMemo } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Search, SlidersHorizontal, Zap } from 'lucide-react'
import AppLayout from '../components/layout/AppLayout'
import ProCard from '../components/booking/ProCard'
import { PROFESSIONALS, SERVICES } from '../utils/data'

export default function Professionals() {
  const { serviceId } = useParams()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [onlyAvailable, setOnlyAvailable] = useState(false)
  const [sortBy, setSortBy] = useState('rating')

  const service = SERVICES.find(s => s.id === serviceId)

  const pros = useMemo(() => {
    let list = PROFESSIONALS.filter(p => p.service === serviceId)
    if (onlyAvailable) list = list.filter(p => p.available)
    if (search) list = list.filter(p =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.skills.some(s => s.toLowerCase().includes(search.toLowerCase()))
    )
    list = [...list].sort((a, b) =>
      sortBy === 'rating' ? b.rating - a.rating :
      sortBy === 'experience' ? b.experience - a.experience :
      a.reviews - b.reviews
    )
    return list
  }, [serviceId, search, onlyAvailable, sortBy])

  if (!service) {
    navigate('/services')
    return null
  }

  return (
    <AppLayout>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <button
            onClick={() => navigate('/services')}
            className="inline-flex items-center gap-2 text-sm mb-4 hover:opacity-70 transition-opacity"
            style={{ color: 'var(--text-muted)' }}
          >
            <ArrowLeft size={16} /> All Services
          </button>

          <div className="flex items-center gap-3 mb-2">
            <span className="text-4xl">{service.emoji}</span>
            <h1 className="font-display text-4xl font-bold" style={{ color: 'var(--text)' }}>
              {service.label}s Near You
            </h1>
          </div>
          <p style={{ color: 'var(--text-muted)' }}>{pros.length} professionals found</p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col sm:flex-row gap-3 mb-8"
        >
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2"
                    style={{ color: 'var(--text-muted)' }} />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search by name or skill…"
              className="input-field pl-9"
            />
          </div>

          <div className="flex gap-2 items-center">
            <SlidersHorizontal size={16} style={{ color: 'var(--text-muted)' }} />
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="input-field py-2.5 pr-8 text-sm"
              style={{ width: 'auto', minWidth: 140 }}
            >
              <option value="rating">Highest Rated</option>
              <option value="experience">Most Experienced</option>
              <option value="reviews">Most Reviewed</option>
            </select>

            <label className="flex items-center gap-2 px-3 py-2.5 rounded-xl cursor-pointer border text-sm"
                   style={{ border: '1px solid var(--border)', color: 'var(--text-muted)' }}>
              <input
                type="checkbox"
                checked={onlyAvailable}
                onChange={e => setOnlyAvailable(e.target.checked)}
                className="accent-orange-500"
              />
              Available only
            </label>
          </div>
        </motion.div>

        {/* Grid */}
        {pros.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                      className="text-center py-20">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="font-display text-xl font-bold mb-2" style={{ color: 'var(--text)' }}>
              No professionals found
            </h3>
            <p style={{ color: 'var(--text-muted)' }}>Try adjusting your filters</p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-5">
            {pros.map((pro, i) => (
              <ProCard
                key={pro.id}
                pro={pro}
                index={i}
                onBook={(p) => navigate(`/book/${serviceId}/${p.id}`)}
              />
            ))}
          </div>
        )}

        {/* Emergency CTA */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
          className="mt-10 p-5 rounded-2xl border border-brand-500/30 flex items-center gap-4"
          style={{ background: 'rgba(249,115,22,0.06)' }}
        >
          <Zap size={24} className="text-brand-400 shrink-0 animate-pulse" />
          <div>
            <p className="font-semibold text-sm" style={{ color: 'var(--text)' }}>
              Need someone urgently?
            </p>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              Toggle "Emergency" during booking for priority response in under 15 minutes.
            </p>
          </div>
        </motion.div>
      </div>
    </AppLayout>
  )
}
