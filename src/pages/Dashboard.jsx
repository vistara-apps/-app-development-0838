import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useApp } from '../contexts/AppContext'
import { 
  Upload, 
  TrendingUp, 
  Users, 
  Eye,
  MessageCircle,
  Clock,
  Star,
  ArrowRight
} from 'lucide-react'
import PitchCard from '../components/PitchCard'
import UserProfileHeader from '../components/UserProfileHeader'

function Dashboard() {
  const { user } = useAuth()
  const { pitches, interactions, getInteractionsForPitch } = useApp()

  const userPitches = pitches.filter(pitch => pitch.userId === user.userId)
  const recentInteractions = interactions
    .filter(interaction => 
      user.role === 'founder' 
        ? userPitches.some(pitch => pitch.pitchId === interaction.pitchId)
        : interaction.investorUserId === user.userId
    )
    .slice(0, 5)

  const stats = {
    totalPitches: userPitches.length,
    totalViews: userPitches.reduce((sum, pitch) => 
      sum + getInteractionsForPitch(pitch.pitchId).length, 0
    ),
    avgScore: userPitches.length > 0 
      ? Math.round(userPitches.reduce((sum, pitch) => 
          sum + (pitch.aiAnalysisScore || 0), 0) / userPitches.length)
      : 0,
    activeConnections: recentInteractions.filter(i => 
      i.status === 'interested' || i.status === 'contacted'
    ).length
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Profile Header */}
      <UserProfileHeader user={user} />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-dark-surface rounded-lg p-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
              <Upload className="w-6 h-6 text-accent" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-dark-text-secondary">
                {user.role === 'founder' ? 'Total Pitches' : 'Pitches Viewed'}
              </p>
              <p className="text-2xl font-semibold text-dark-text-primary">
                {stats.totalPitches}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-dark-surface rounded-lg p-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
              <Eye className="w-6 h-6 text-primary" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-dark-text-secondary">Total Views</p>
              <p className="text-2xl font-semibold text-dark-text-primary">
                {stats.totalViews}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-dark-surface rounded-lg p-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center">
              <Star className="w-6 h-6 text-yellow-500" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-dark-text-secondary">Avg AI Score</p>
              <p className="text-2xl font-semibold text-dark-text-primary">
                {stats.avgScore}/100
              </p>
            </div>
          </div>
        </div>

        <div className="bg-dark-surface rounded-lg p-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-green-500" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-dark-text-secondary">Active Connections</p>
              <p className="text-2xl font-semibold text-dark-text-primary">
                {stats.activeConnections}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Pitches / Quick Actions */}
        <div className="lg:col-span-2">
          <div className="bg-dark-surface rounded-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-dark-text-primary">
                {user.role === 'founder' ? 'Your Pitches' : 'Recent Discoveries'}
              </h2>
              {user.role === 'founder' ? (
                <Link
                  to="/upload"
                  className="flex items-center text-accent hover:text-accent/80 font-medium"
                >
                  Upload New
                  <ArrowRight className="ml-1 w-4 h-4" />
                </Link>
              ) : (
                <Link
                  to="/discover"
                  className="flex items-center text-accent hover:text-accent/80 font-medium"
                >
                  Discover More
                  <ArrowRight className="ml-1 w-4 h-4" />
                </Link>
              )}
            </div>

            {userPitches.length > 0 ? (
              <div className="space-y-4">
                {userPitches.slice(0, 3).map((pitch) => (
                  <PitchCard key={pitch.pitchId} pitch={pitch} />
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Upload className="w-12 h-12 text-dark-text-secondary mx-auto mb-4" />
                <h3 className="text-lg font-medium text-dark-text-primary mb-2">
                  {user.role === 'founder' 
                    ? 'Upload Your First Pitch' 
                    : 'No Pitches Viewed Yet'
                  }
                </h3>
                <p className="text-dark-text-secondary mb-4">
                  {user.role === 'founder'
                    ? 'Get started by uploading your pitch video and receive AI-powered feedback.'
                    : 'Start discovering amazing startups looking for investment.'
                  }
                </p>
                <Link
                  to={user.role === 'founder' ? '/upload' : '/discover'}
                  className="bg-accent text-white px-6 py-2 rounded-md font-medium hover:opacity-90 transition-opacity"
                >
                  {user.role === 'founder' ? 'Upload Pitch' : 'Discover Pitches'}
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Activity Feed */}
        <div className="bg-dark-surface rounded-lg p-6">
          <h2 className="text-xl font-semibold text-dark-text-primary mb-6">
            Recent Activity
          </h2>
          
          {recentInteractions.length > 0 ? (
            <div className="space-y-4">
              {recentInteractions.map((interaction) => (
                <div key={interaction.interactionId} className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
                    {interaction.status === 'viewed' && <Eye className="w-4 h-4 text-accent" />}
                    {interaction.status === 'interested' && <Star className="w-4 h-4 text-yellow-500" />}
                    {interaction.status === 'contacted' && <MessageCircle className="w-4 h-4 text-green-500" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-dark-text-primary">
                      {user.role === 'founder' 
                        ? `Investor viewed your pitch`
                        : `You viewed a pitch`
                      }
                    </p>
                    <p className="text-xs text-dark-text-secondary">
                      {new Date(interaction.viewTimestamp).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Clock className="w-8 h-8 text-dark-text-secondary mx-auto mb-3" />
              <p className="text-dark-text-secondary">No recent activity</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Dashboard