import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { 
  User, 
  Building, 
  MapPin, 
  Mail, 
  Edit, 
  Save, 
  X,
  Settings,
  Crown
} from 'lucide-react'

function Profile() {
  const { user, updateProfile } = useAuth()
  const [editing, setEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    company: user.profileData?.company || '',
    location: user.profileData?.location || '',
    industry: user.profileData?.industry || '',
    stage: user.profileData?.stage || '',
    bio: user.profileData?.bio || ''
  })

  const handleSave = () => {
    updateProfile({
      name: formData.name,
      email: formData.email,
      profileData: {
        ...user.profileData,
        company: formData.company,
        location: formData.location,
        industry: formData.industry,
        stage: formData.stage,
        bio: formData.bio
      }
    })
    setEditing(false)
  }

  const handleCancel = () => {
    setFormData({
      name: user.name,
      email: user.email,
      company: user.profileData?.company || '',
      location: user.profileData?.location || '',
      industry: user.profileData?.industry || '',
      stage: user.profileData?.stage || '',
      bio: user.profileData?.bio || ''
    })
    setEditing(false)
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-dark-surface rounded-lg p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-semibold text-dark-text-primary">
                {user.name}
              </h1>
              <div className="flex items-center space-x-2">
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

          {!editing ? (
            <button
              onClick={() => setEditing(true)}
              className="flex items-center bg-accent text-white px-4 py-2 rounded-md font-medium hover:opacity-90 transition-opacity"
            >
              <Edit className="w-4 h-4 mr-2" />
              Edit Profile
            </button>
          ) : (
            <div className="flex space-x-2">
              <button
                onClick={handleSave}
                className="flex items-center bg-green-600 text-white px-4 py-2 rounded-md font-medium hover:bg-green-700 transition-colors"
              >
                <Save className="w-4 h-4 mr-2" />
                Save
              </button>
              <button
                onClick={handleCancel}
                className="flex items-center bg-gray-600 text-white px-4 py-2 rounded-md font-medium hover:bg-gray-700 transition-colors"
              >
                <X className="w-4 h-4 mr-2" />
                Cancel
              </button>
            </div>
          )}
        </div>

        {/* Profile Form */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Basic Information */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-dark-text-primary">
              Basic Information
            </h2>
            
            <div>
              <label className="block text-sm font-medium text-dark-text-primary mb-1">
                Full Name
              </label>
              {editing ? (
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-3 py-2 bg-dark-bg border border-gray-600 rounded-md text-dark-text-primary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                />
              ) : (
                <div className="flex items-center px-3 py-2 bg-dark-bg border border-gray-600 rounded-md">
                  <User className="w-4 h-4 text-dark-text-secondary mr-2" />
                  <span className="text-dark-text-primary">{user.name}</span>
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-text-primary mb-1">
                Email
              </label>
              {editing ? (
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-3 py-2 bg-dark-bg border border-gray-600 rounded-md text-dark-text-primary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                />
              ) : (
                <div className="flex items-center px-3 py-2 bg-dark-bg border border-gray-600 rounded-md">
                  <Mail className="w-4 h-4 text-dark-text-secondary mr-2" />
                  <span className="text-dark-text-primary">{user.email}</span>
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-text-primary mb-1">
                {user.role === 'founder' ? 'Company' : 'Fund/Organization'}
              </label>
              {editing ? (
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({...formData, company: e.target.value})}
                  className="w-full px-3 py-2 bg-dark-bg border border-gray-600 rounded-md text-dark-text-primary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                />
              ) : (
                <div className="flex items-center px-3 py-2 bg-dark-bg border border-gray-600 rounded-md">
                  <Building className="w-4 h-4 text-dark-text-secondary mr-2" />
                  <span className="text-dark-text-primary">{formData.company}</span>
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-text-primary mb-1">
                Location
              </label>
              {editing ? (
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({...formData, location: e.target.value})}
                  className="w-full px-3 py-2 bg-dark-bg border border-gray-600 rounded-md text-dark-text-primary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                />
              ) : (
                <div className="flex items-center px-3 py-2 bg-dark-bg border border-gray-600 rounded-md">
                  <MapPin className="w-4 h-4 text-dark-text-secondary mr-2" />
                  <span className="text-dark-text-primary">{formData.location}</span>
                </div>
              )}
            </div>
          </div>

          {/* Role-specific Information */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-dark-text-primary">
              {user.role === 'founder' ? 'Startup Details' : 'Investment Focus'}
            </h2>

            {user.role === 'founder' ? (
              <>
                <div>
                  <label className="block text-sm font-medium text-dark-text-primary mb-1">
                    Industry
                  </label>
                  {editing ? (
                    <select
                      value={formData.industry}
                      onChange={(e) => setFormData({...formData, industry: e.target.value})}
                      className="w-full px-3 py-2 bg-dark-bg border border-gray-600 rounded-md text-dark-text-primary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                    >
                      <option value="">Select Industry</option>
                      <option value="Technology">Technology</option>
                      <option value="Healthcare">Healthcare</option>
                      <option value="FinTech">FinTech</option>
                      <option value="E-commerce">E-commerce</option>
                      <option value="SaaS">SaaS</option>
                      <option value="AI/ML">AI/ML</option>
                      <option value="Other">Other</option>
                    </select>
                  ) : (
                    <div className="px-3 py-2 bg-dark-bg border border-gray-600 rounded-md">
                      <span className="text-dark-text-primary">{formData.industry}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-dark-text-primary mb-1">
                    Stage
                  </label>
                  {editing ? (
                    <select
                      value={formData.stage}
                      onChange={(e) => setFormData({...formData, stage: e.target.value})}
                      className="w-full px-3 py-2 bg-dark-bg border border-gray-600 rounded-md text-dark-text-primary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                    >
                      <option value="">Select Stage</option>
                      <option value="Pre-Seed">Pre-Seed</option>
                      <option value="Seed">Seed</option>
                      <option value="Series A">Series A</option>
                      <option value="Series B">Series B</option>
                      <option value="Growth">Growth</option>
                    </select>
                  ) : (
                    <div className="px-3 py-2 bg-dark-bg border border-gray-600 rounded-md">
                      <span className="text-dark-text-primary">{formData.stage}</span>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div>
                <p className="text-dark-text-secondary text-sm">
                  Investment preferences can be configured in the settings.
                </p>
                <button className="mt-2 flex items-center text-accent hover:text-accent/80">
                  <Settings className="w-4 h-4 mr-2" />
                  Configure Preferences
                </button>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-dark-text-primary mb-1">
                Bio
              </label>
              {editing ? (
                <textarea
                  value={formData.bio}
                  onChange={(e) => setFormData({...formData, bio: e.target.value})}
                  rows={4}
                  className="w-full px-3 py-2 bg-dark-bg border border-gray-600 rounded-md text-dark-text-primary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                  placeholder="Tell us about yourself..."
                />
              ) : (
                <div className="px-3 py-2 bg-dark-bg border border-gray-600 rounded-md min-h-[100px]">
                  <span className="text-dark-text-primary whitespace-pre-wrap">
                    {formData.bio || 'No bio provided yet.'}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Account Settings */}
        <div className="mt-8 pt-8 border-t border-gray-700">
          <h2 className="text-lg font-semibold text-dark-text-primary mb-4">
            Account Settings
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-dark-bg p-4 rounded-lg">
              <h3 className="text-dark-text-primary font-medium mb-2">Subscription</h3>
              <div className="flex items-center justify-between">
                <span className="text-dark-text-secondary">Current Plan</span>
                <span className="capitalize text-accent font-medium">{user.subscriptionTier}</span>
              </div>
            </div>
            <div className="bg-dark-bg p-4 rounded-lg">
              <h3 className="text-dark-text-primary font-medium mb-2">Account Type</h3>
              <div className="flex items-center justify-between">
                <span className="text-dark-text-secondary">Role</span>
                <span className="capitalize text-accent font-medium">{user.role}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile