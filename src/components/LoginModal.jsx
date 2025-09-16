import React, { useState } from 'react'
import { Dialog } from '@headlessui/react'
import { X, Users, Briefcase } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

function LoginModal() {
  const { showLoginModal, setShowLoginModal, login, register } = useAuth()
  const [isLogin, setIsLogin] = useState(true)
  const [selectedRole, setSelectedRole] = useState('founder')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      if (isLogin) {
        await login(formData.email, formData.password, selectedRole)
      } else {
        await register(formData.name, formData.email, formData.password, selectedRole)
      }
    } catch (error) {
      console.error('Auth error:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog 
      open={showLoginModal} 
      onClose={() => setShowLoginModal(false)}
      className="relative z-50"
    >
      <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
      
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Dialog.Panel className="w-full max-w-md bg-dark-surface rounded-xl shadow-modal p-6">
          <div className="flex justify-between items-center mb-6">
            <Dialog.Title className="text-xl font-semibold text-dark-text-primary">
              {isLogin ? 'Sign In' : 'Create Account'}
            </Dialog.Title>
            <button
              onClick={() => setShowLoginModal(false)}
              className="text-dark-text-secondary hover:text-dark-text-primary"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Role Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-dark-text-primary mb-2">
              I am a:
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setSelectedRole('founder')}
                className={`flex items-center justify-center p-3 rounded-lg border-2 transition-colors ${
                  selectedRole === 'founder'
                    ? 'border-accent bg-accent/10 text-accent'
                    : 'border-gray-600 text-dark-text-secondary hover:border-gray-500'
                }`}
              >
                <Briefcase className="w-4 h-4 mr-2" />
                Founder
              </button>
              <button
                type="button"
                onClick={() => setSelectedRole('investor')}
                className={`flex items-center justify-center p-3 rounded-lg border-2 transition-colors ${
                  selectedRole === 'investor'
                    ? 'border-accent bg-accent/10 text-accent'
                    : 'border-gray-600 text-dark-text-secondary hover:border-gray-500'
                }`}
              >
                <Users className="w-4 h-4 mr-2" />
                Investor
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block text-sm font-medium text-dark-text-primary mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-3 py-2 bg-dark-bg border border-gray-600 rounded-md text-dark-text-primary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                  required={!isLogin}
                />
              </div>
            )}
            
            <div>
              <label className="block text-sm font-medium text-dark-text-primary mb-1">
                Email
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-3 py-2 bg-dark-bg border border-gray-600 rounded-md text-dark-text-primary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-dark-text-primary mb-1">
                Password
              </label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                className="w-full px-3 py-2 bg-dark-bg border border-gray-600 rounded-md text-dark-text-primary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-accent text-white py-2 px-4 rounded-md font-medium hover:opacity-90 disabled:opacity-50 transition-opacity"
            >
              {loading ? 'Please wait...' : (isLogin ? 'Sign In' : 'Create Account')}
            </button>
          </form>

          <div className="mt-4 text-center">
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-sm text-accent hover:text-accent/80"
            >
              {isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
            </button>
          </div>
        </Dialog.Panel>
      </div>
    </Dialog>
  )
}

export default LoginModal