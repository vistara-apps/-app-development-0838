import React, { useState, useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import { AppProvider } from './contexts/AppContext'
import AppShell from './components/AppShell'
import LandingPage from './pages/LandingPage'
import Dashboard from './pages/Dashboard'
import PitchUpload from './pages/PitchUpload'
import PitchView from './pages/PitchView'
import InvestorDiscovery from './pages/InvestorDiscovery'
import Profile from './pages/Profile'
import LoginModal from './components/LoginModal'

function AppRoutes() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark-bg">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent"></div>
      </div>
    )
  }

  if (!user) {
    return <LandingPage />
  }

  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/upload" element={<PitchUpload />} />
        <Route path="/pitch/:id" element={<PitchView />} />
        <Route path="/discover" element={<InvestorDiscovery />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppShell>
  )
}

function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <div className="min-h-screen bg-dark-bg text-dark-text-primary">
          <AppRoutes />
          <LoginModal />
        </div>
      </AppProvider>
    </AuthProvider>
  )
}

export default App