import React from 'react'
import { Link } from 'react-router-dom'
import { 
  Play, 
  Calendar, 
  TrendingUp, 
  Star, 
  Eye, 
  MessageCircle 
} from 'lucide-react'
import { useApp } from '../contexts/AppContext'
import Tag from './Tag'

function PitchCard({ pitch, variant = 'default' }) {
  const { getInteractionsForPitch } = useApp()
  const interactions = getInteractionsForPitch(pitch.pitchId)
  const views = interactions.length
  const interested = interactions.filter(i => i.status === 'interested').length

  return (
    <div className={`bg-dark-bg rounded-lg p-4 hover:bg-gray-700 transition-colors ${
      variant === 'expanded' ? 'lg:p-6' : ''
    }`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <Link
            to={`/pitch/${pitch.pitchId}`}
            className="text-lg font-medium text-dark-text-primary hover:text-accent transition-colors line-clamp-1"
          >
            {pitch.title}
          </Link>
          {pitch.description && variant === 'expanded' && (
            <p className="text-dark-text-secondary text-sm mt-1 line-clamp-2">
              {pitch.description}
            </p>
          )}
        </div>
        
        {pitch.aiAnalysisScore && (
          <div className="ml-3 flex items-center bg-accent/20 px-2 py-1 rounded">
            <Star className="w-3 h-3 text-accent mr-1" />
            <span className="text-xs text-accent font-medium">
              {pitch.aiAnalysisScore}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-2 mb-3">
        <Tag variant="secondary">{pitch.industry}</Tag>
        <Tag variant="outline">{pitch.stage}</Tag>
        {pitch.seekingAmount && (
          <Tag variant="primary">
            ${(pitch.seekingAmount / 1000000).toFixed(1)}M
          </Tag>
        )}
      </div>

      <div className="flex items-center justify-between text-sm text-dark-text-secondary">
        <div className="flex items-center space-x-4">
          <div className="flex items-center">
            <Calendar className="w-4 h-4 mr-1" />
            <span>{new Date(pitch.uploadTimestamp).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center">
            <Eye className="w-4 h-4 mr-1" />
            <span>{views}</span>
          </div>
          {interested > 0 && (
            <div className="flex items-center text-green-500">
              <MessageCircle className="w-4 h-4 mr-1" />
              <span>{interested}</span>
            </div>
          )}
        </div>

        <Link
          to={`/pitch/${pitch.pitchId}`}
          className="flex items-center text-accent hover:text-accent/80 font-medium"
        >
          <Play className="w-4 h-4 mr-1" />
          View
        </Link>
      </div>
    </div>
  )
}

export default PitchCard