import React from 'react'
import { motion } from 'framer-motion'

export function Spinner({ size = 24, className = '' }) {
  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
      className={className}
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        border: '2.5px solid rgba(249,115,22,0.2)',
        borderTop: '2.5px solid #f97316',
      }}
    />
  )
}

export function PageLoader() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center"
         style={{ background: 'var(--bg)' }}>
      <div className="flex flex-col items-center gap-4">
        <Spinner size={48} />
        <p className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>Loading…</p>
      </div>
    </div>
  )
}

export function ButtonLoader() {
  return <Spinner size={18} className="inline-block" />
}
