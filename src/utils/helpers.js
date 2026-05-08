export const formatDate = (iso) => {
  if (!iso) return '—'
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}

export const formatTime = (iso) => {
  if (!iso) return '—'
  return new Date(iso).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
}

export const delay = (ms) => new Promise(r => setTimeout(r, ms))

export const validateEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

export const validatePhone = (phone) =>
  /^[6-9]\d{9}$/.test(phone.replace(/\s/g, ''))

export const getInitials = (name) =>
  name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'U'

export const arrivalTime = () => {
  const now = new Date()
  now.setMinutes(now.getMinutes() + Math.floor(Math.random() * 30) + 15)
  return now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
}
