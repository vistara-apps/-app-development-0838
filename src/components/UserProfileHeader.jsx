import React from 'react'
import { Link } from 'react-router-dom'
import { User, Building, Crown, Settings } from 'lucide-react'

function UserProfileHeader({ user, variant = 'founder' }) {
  return (
    <div className="bg-dark-surface rounded-lg p-6 mb-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center">
            <User className="w-8 h-8 text-white" />
          </div>
          
          <div>
            <h1 className="text-2xl font-semibold text-dark-text-primary">
              Welcome back, {user.name}
            </h1>
            <div className="flex items-center space-x-3 mt-1">
              <div className="flex items-center text-dark-text-secondary">
                <Building className="w-4 h-4 mr-1" />
                <span className="text-sm">{user.profileData?.company}</span>
              </div>
              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-accent/20 text-accent">
                {user.role}
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-yellow-500/20 text-yellow-500">
                <Crown className="w-3 h-3 mr-1" />
                {user.subscriptionTier}
              </span>
            </div>
          </div>
        </div>

        <Link
          to="/profile"
          className="flex items-center text-dark-text-secondary hover:text-dark-text-primary transition-colors"
        >
          <Settings className="w-5 h-5 mr-2" />
          <span>Settings</span>
        </Link>
      </div>
    </div>
  )
}

export default UserProfileHeader