import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Calendar, Clock, MapPin, Zap, FileText, AlertTriangle } from 'lucide-react'
import AppLayout from '../components/layout/AppLayout'
import { PROFESSIONALS, SERVICES } from '../utils/data'
import { useApp } from '../context/AppContext'
import { delay, arrivalTime } from '../utils/helpers'
import { ButtonLoader } from '../components/ui/Loader'
import StarRating from '../components/ui/StarRating'

export default function Book() {
  const { serviceId, proId } = useParams()
  const navigate = useNavigate()
  const { addBooking, toast } = useApp()

  const pro = PROFESSIONALS.find(p => p.id === parseInt(proId))
  const service = SERVICES.find(s => s.id === serviceId)

  const today = new Date().toISOString().split('T')[0]

  const [form, setForm] = useState({
    date: today, time: '10:00', address: '', emergency: false, notes: '',
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const set = (k) => (e) => {
    const val = k === 'emergency' ? e.target.checked : e.target.value
    setForm(p => ({ ...p, [k]: val }))
    setErrors(p => ({ ...p, [k]: '' }))
  }

  const validate = () => {
    const e = {}
    if (!form.date) e.date = 'Please select a date'
    else if (form.date < today) e.date = 'Date cannot be in the past'
    if (!form.time) e.time = 'Please select a time'
    if (!form.address.trim() || form.address.trim().length < 10) e.address = 'Enter a complete address (min 10 characters)'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleBook = async () => {
    if (!validate()) return
    setLoading(true)
    await delay(1600)

    const booking = addBooking({
      pro,
      service,
      date: form.date,
      time: form.time,
      address: form.address,
      emergency: form.emergency,
      notes: form.notes,
      eta: arrivalTime(),
    })

    toast({ message: 'Booking confirmed! 🎉', type: 'success' })
    navigate('/booking-success', { state: { booking } })
    setLoading(false)
  }

  if (!pro || !service) {
    navigate('/services')
    return null
  }

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <button onClick={() => navigate(-1)}
                  className="inline-flex items-center gap-2 text-sm mb-6 hover:opacity-70 transition-opacity"
                  style={{ color: 'var(--text-muted)' }}>
            <ArrowLeft size={16} /> Back
          </button>

          <h1 className="font-display text-3xl font-bold mb-8" style={{ color: 'var(--text)' }}>
            Book {service.label}
          </h1>

          {/* Pro Summary */}
          <div className="card mb-6 flex items-center gap-4">
            <img src={pro.avatar} alt={pro.name}
                 className="w-14 h-14 rounded-2xl" style={{ background: 'rgba(249,115,22,0.1)' }} />
            <div className="flex-1">
              <h3 className="font-display font-semibold" style={{ color: 'var(--text)' }}>{pro.name}</h3>
              <div className="flex items-center gap-2 mt-1">
                <StarRating rating={pro.rating} size={12} />
                <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  {pro.rating} · {pro.reviews} reviews · {pro.experience} yrs exp
                </span>
              </div>
            </div>
            <div className="text-right">
              <p className="font-display font-bold text-gradient">{pro.price}</p>
              <span className="badge badge-green text-[10px]">Available</span>
            </div>
          </div>

          {/* Emergency Toggle */}
          <motion.label
            whileTap={{ scale: 0.98 }}
            className={`flex items-center gap-4 p-4 rounded-2xl border cursor-pointer mb-6 transition-all
                        ${form.emergency
                          ? 'border-red-500/40 bg-red-500/08'
                          : 'border-[var(--border)] hover:border-red-500/20'}`}
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all
                             ${form.emergency ? 'bg-red-500/20' : 'bg-white/5'}`}>
              <AlertTriangle size={20} className={form.emergency ? 'text-red-400' : 'text-[var(--text-muted)]'} />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-sm" style={{ color: 'var(--text)' }}>Emergency Service</p>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                Priority dispatch — professional arrives in under 15 minutes. Additional charges may apply.
              </p>
            </div>
            <div className={`relative w-12 h-6 rounded-full transition-all duration-200
                             ${form.emergency ? 'bg-red-500' : 'bg-white/10'}`}>
              <input type="checkbox" checked={form.emergency} onChange={set('emergency')} className="sr-only" />
              <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all duration-200
                               ${form.emergency ? 'left-7' : 'left-1'}`} />
            </div>
          </motion.label>

          {/* Form */}
          <div className="card space-y-5">
            {/* Date */}
            <div>
              <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider mb-2"
                     style={{ color: 'var(--text-muted)' }}>
                <Calendar size={13} /> Date
              </label>
              <input type="date" value={form.date} min={today} onChange={set('date')}
                     className="input-field" />
              {errors.date && <p className="text-xs text-red-400 mt-1.5">{errors.date}</p>}
            </div>

            {/* Time */}
            <div>
              <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider mb-2"
                     style={{ color: 'var(--text-muted)' }}>
                <Clock size={13} /> Preferred Time
              </label>
              <input type="time" value={form.time} onChange={set('time')}
                     className="input-field" />
              {errors.time && <p className="text-xs text-red-400 mt-1.5">{errors.time}</p>}
            </div>

            {/* Address */}
            <div>
              <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider mb-2"
                     style={{ color: 'var(--text-muted)' }}>
                <MapPin size={13} /> Service Address
              </label>
              <textarea
                value={form.address}
                onChange={set('address')}
                placeholder="Flat/House No., Street, Area, City, PIN…"
                rows={3}
                className="input-field resize-none"
              />
              {errors.address && <p className="text-xs text-red-400 mt-1.5">{errors.address}</p>}
            </div>

            {/* Notes */}
            <div>
              <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider mb-2"
                     style={{ color: 'var(--text-muted)' }}>
                <FileText size={13} /> Notes <span className="normal-case font-normal">(optional)</span>
              </label>
              <textarea
                value={form.notes}
                onChange={set('notes')}
                placeholder="Describe the issue in detail. E.g., 'Main circuit breaker keeps tripping since morning'…"
                rows={3}
                className="input-field resize-none"
              />
            </div>

            {/* Price estimate */}
            <div className="p-4 rounded-xl flex items-center justify-between"
                 style={{ background: 'rgba(249,115,22,0.06)' }}>
              <div>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Estimated price</p>
                <p className="font-display font-bold text-gradient text-xl">{pro.price}</p>
              </div>
              {form.emergency && (
                <span className="badge badge-red text-xs">+ Emergency surcharge</span>
              )}
            </div>

            <button
              onClick={handleBook}
              disabled={loading}
              className="btn-primary w-full justify-center py-4 text-base"
            >
              {loading ? <><ButtonLoader /> Confirming…</> : <><Zap size={18} /> Confirm Booking</>}
            </button>

            <p className="text-xs text-center" style={{ color: 'var(--text-muted)' }}>
              🔒 Your booking details are stored locally only. We never share your address or data.
            </p>
          </div>
        </motion.div>
      </div>
    </AppLayout>
  )
}
