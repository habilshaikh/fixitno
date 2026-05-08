import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { AppProvider } from './context/AppContext'
import ToastContainer from './components/ui/Toast'
import ProtectedRoute from './components/layout/ProtectedRoute'

import Landing       from './pages/Landing'
import Login         from './pages/Login'
import Signup        from './pages/Signup'
import Dashboard     from './pages/Dashboard'
import Services      from './pages/Services'
import Professionals from './pages/Professionals'
import Book          from './pages/Book'
import BookingSuccess from './pages/BookingSuccess'
import Bookings      from './pages/Bookings'
import Saved         from './pages/Saved'
import Settings      from './pages/Settings'

const Protected = ({ children }) => (
  <ProtectedRoute>{children}</ProtectedRoute>
)

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ToastContainer />
        <Routes>
          {/* Public */}
          <Route path="/"       element={<Landing />} />
          <Route path="/login"  element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Protected */}
          <Route path="/dashboard" element={<Protected><Dashboard /></Protected>} />
          <Route path="/services"  element={<Protected><Services /></Protected>} />
          <Route path="/professionals/:serviceId" element={<Protected><Professionals /></Protected>} />
          <Route path="/book/:serviceId/:proId"   element={<Protected><Book /></Protected>} />
          <Route path="/booking-success"          element={<Protected><BookingSuccess /></Protected>} />
          <Route path="/bookings" element={<Protected><Bookings /></Protected>} />
          <Route path="/saved"    element={<Protected><Saved /></Protected>} />
          <Route path="/settings" element={<Protected><Settings /></Protected>} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  )
}
