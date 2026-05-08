import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Zap, Shield, Clock, Star, ChevronDown } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { TESTIMONIALS, STATS, SERVICES } from '../utils/data'
import StarRating from '../components/ui/StarRating'

export default function Landing() {
  const { user, isDark, toggleTheme } = useApp()
  const navigate = useNavigate()
  const [activeTestimonial, setActiveTestimonial] = useState(0)

  useEffect(() => {
    if (user) navigate('/dashboard')
  }, [user])

  useEffect(() => {
    const t = setInterval(() => setActiveTestimonial(p => (p + 1) % TESTIMONIALS.length), 4000)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="min-h-screen noise-bg" style={{ background: 'var(--bg)' }}>
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-4 md:px-8 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <div className="w-8 h-8 rounded-lg brand-gradient flex items-center justify-center shadow-glow-sm">
              <Zap size={16} className="text-white" />
            </div>
            <span className="font-display text-lg font-bold text-gradient">FixitNow</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <button onClick={toggleTheme} className="p-2 rounded-lg hover:bg-white/5 transition-all"
                    style={{ color: 'var(--text-muted)' }}>
              {isDark ? '☀️' : '🌙'}
            </button>
            <button onClick={() => navigate('/login')} className="btn-ghost text-sm px-4 py-2">
              Log in
            </button>
            <button onClick={() => navigate('/signup')} className="btn-primary text-sm px-4 py-2">
              Get Started
            </button>
          </motion.div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center px-4 pt-24 pb-16 overflow-hidden">
        {/* Background orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-15 blur-3xl"
               style={{ background: 'radial-gradient(circle, #f97316, transparent)' }} />
          <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full opacity-10 blur-3xl"
               style={{ background: 'radial-gradient(circle, #fbbf24, transparent)' }} />
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium mb-8"
                 style={{ borderColor: 'rgba(249,115,22,0.3)', background: 'rgba(249,115,22,0.08)', color: '#fb923c' }}>
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              2,400+ Verified Professionals Online
            </div>

            <h1 className="font-display text-5xl md:text-7xl font-extrabold leading-tight mb-6">
              <span style={{ color: 'var(--text)' }}>Fix Anything</span>
              <br />
              <span className="text-gradient">Instantly.</span>
            </h1>

            <p className="text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
               style={{ color: 'var(--text-muted)' }}>
              Book trusted local electricians, plumbers, cleaners & carpenters in under 60 seconds.
              Emergency response available 24/7.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <button
                onClick={() => navigate('/signup')}
                className="btn-primary text-base px-8 py-4 animate-pulse-glow"
              >
                Book a Pro Now <ArrowRight size={18} />
              </button>
              <button
                onClick={() => navigate('/login')}
                className="btn-ghost text-base px-8 py-4"
              >
                View Services <ChevronDown size={18} />
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
              {STATS.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="card text-center py-4"
                >
                  <div className="font-display text-2xl font-bold text-gradient">{s.value}</div>
                  <div className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{s.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="font-display text-4xl font-bold mb-4" style={{ color: 'var(--text)' }}>
              Every Home Need, <span className="text-gradient">Covered.</span>
            </h2>
            <p style={{ color: 'var(--text-muted)' }}>Professional services starting at ₹299/hr</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((s, i) => (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                onClick={() => navigate('/signup')}
                className={`card cursor-pointer border bg-gradient-to-br ${s.color} ${s.borderColor} group`}
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-200 w-fit">
                  {s.emoji}
                </div>
                <h3 className="font-display text-lg font-bold mb-2" style={{ color: 'var(--text)' }}>
                  {s.label}
                </h3>
                <p className="text-sm mb-4" style={{ color: 'var(--text-muted)' }}>{s.description}</p>
                <div className="flex items-center justify-between text-xs">
                  <span style={{ color: 'var(--text-muted)' }}>from {s.avgPrice}</span>
                  <span className="badge badge-green">{s.avgTime} avg</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="font-display text-4xl font-bold mb-4" style={{ color: 'var(--text)' }}>
              Why Choose <span className="text-gradient">FixitNow?</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Zap,    title: 'Instant Booking',   desc: 'Get a pro at your door in under 30 minutes. Emergency service available 24/7.' },
              { icon: Shield, title: 'Verified & Trusted', desc: 'Every professional is background-checked, ID-verified, and rated by real customers.' },
              { icon: Clock,  title: 'Real-Time Tracking', desc: 'Know exactly when your pro arrives. Live status updates and professional ETA.' },
            ].map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card text-center group"
              >
                <div className="w-14 h-14 rounded-2xl brand-gradient mx-auto mb-5 flex items-center justify-center
                                shadow-glow-sm group-hover:shadow-glow transition-all duration-300">
                  <Icon size={24} className="text-white" />
                </div>
                <h3 className="font-display text-xl font-bold mb-3" style={{ color: 'var(--text)' }}>{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl font-bold mb-12" style={{ color: 'var(--text)' }}>
              Loved by <span className="text-gradient">1.2 Lakh+</span> Customers
            </h2>

            <div className="relative h-56">
              {TESTIMONIALS.map((t, i) => (
                <motion.div
                  key={i}
                  initial={false}
                  animate={{ opacity: i === activeTestimonial ? 1 : 0, scale: i === activeTestimonial ? 1 : 0.95 }}
                  transition={{ duration: 0.5 }}
                  className={`absolute inset-0 card flex flex-col items-center justify-center p-8
                              ${i === activeTestimonial ? 'pointer-events-auto' : 'pointer-events-none'}`}
                >
                  <img src={t.avatar} alt={t.name} className="w-14 h-14 rounded-full mb-4" />
                  <StarRating rating={t.rating} />
                  <p className="text-base mt-3 mb-4 italic" style={{ color: 'var(--text)' }}>"{t.text}"</p>
                  <div>
                    <p className="font-semibold text-sm" style={{ color: 'var(--text)' }}>{t.name}</p>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{t.role}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="flex justify-center gap-2 mt-4">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTestimonial(i)}
                  className={`w-2 h-2 rounded-full transition-all ${i === activeTestimonial ? 'w-6 bg-brand-500' : 'bg-white/20'}`}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="card p-12"
            style={{ background: 'linear-gradient(135deg, rgba(249,115,22,0.12), rgba(251,191,36,0.06))' }}
          >
            <h2 className="font-display text-4xl font-bold mb-4 text-gradient">
              Need Help Right Now?
            </h2>
            <p className="mb-8" style={{ color: 'var(--text-muted)' }}>
              Join 1.2 lakh+ happy customers. Book your first service today.
            </p>
            <button
              onClick={() => navigate('/signup')}
              className="btn-primary text-base px-10 py-4 mx-auto"
            >
              Book Your First Pro — Free <ArrowRight size={18} />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 text-center border-t" style={{ borderColor: 'var(--border)' }}>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
          © 2025 FixitNow · Built with ❤️ for India · No user data is sold, ever.
        </p>
      </footer>
    </div>
  )
}
