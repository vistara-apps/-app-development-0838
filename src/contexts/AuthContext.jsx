import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showLoginModal, setShowLoginModal] = useState(false)

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem('pitchbridge_user')
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser))
      } catch (error) {
        localStorage.removeItem('pitchbridge_user')
      }
    }
    setLoading(false)
  }, [])

  const login = async (email, password, role = 'founder') => {
    // Mock login - in real app, this would call an API
    const mockUser = {
      userId: Date.now().toString(),
      name: email.split('@')[0],
      email,
      role,
      profileData: {
        company: role === 'founder' ? 'Sample Startup' : 'Sample Ventures',
        industry: role === 'founder' ? 'Technology' : null,
        stage: role === 'founder' ? 'Seed' : null,
        location: 'San Francisco, CA'
      },
      subscriptionTier: 'pro'
    }
    
    setUser(mockUser)
    localStorage.setItem('pitchbridge_user', JSON.stringify(mockUser))
    setShowLoginModal(false)
    return mockUser
  }

  const register = async (name, email, password, role = 'founder') => {
    // Mock registration
    const mockUser = {
      userId: Date.now().toString(),
      name,
      email,
      role,
      profileData: {
        company: role === 'founder' ? 'Your Startup' : 'Your Fund',
        industry: role === 'founder' ? 'Technology' : null,
        stage: role === 'founder' ? 'Pre-Seed' : null,
        location: 'San Francisco, CA'
      },
      subscriptionTier: 'basic'
    }
    
    setUser(mockUser)
    localStorage.setItem('pitchbridge_user', JSON.stringify(mockUser))
    setShowLoginModal(false)
    return mockUser
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('pitchbridge_user')
  }

  const updateProfile = (updates) => {
    const updatedUser = { ...user, ...updates }
    setUser(updatedUser)
    localStorage.setItem('pitchbridge_user', JSON.stringify(updatedUser))
  }

  const value = {
    user,
    loading,
    showLoginModal,
    setShowLoginModal,
    login,
    register,
    logout,
    updateProfile
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}