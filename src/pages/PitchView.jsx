import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useApp } from '../contexts/AppContext'
import { 
  ArrowLeft, 
  Play, 
  Star, 
  TrendingUp, 
  MessageSquare,
  Eye,
  Calendar,
  DollarSign,
  Building,
  Users,
  CheckCircle,
  AlertTriangle,
  Lightbulb
} from 'lucide-react'
import VideoPlayer from '../components/VideoPlayer'
import AIStatusIndicator from '../components/AIStatusIndicator'
import { generateAIFeedback } from '../utils/aiAnalysis'

function PitchView() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { getPitchById, updatePitch, addInteraction, getInteractionsForPitch } = useApp()
  
  const [pitch, setPitch] = useState(null)
  const [analyzing, setAnalyzing] = useState(false)
  const [interactions, setInteractions] = useState([])

  useEffect(() => {
    const pitchData = getPitchById(id)
    if (!pitchData) {
      navigate('/dashboard')
      return
    }
    
    setPitch(pitchData)
    setInteractions(getInteractionsForPitch(id))

    // Record view if user is investor
    if (user.role === 'investor' && pitchData.userId !== user.userId) {
      addInteraction({
        pitchId: id,
        investorUserId: user.userId,
        status: 'viewed'
      })
    }

    // Start AI analysis if not done yet
    if (!pitchData.aiAnalysisScore && !pitchData.aiFeedback) {
      setAnalyzing(true)
      setTimeout(async () => {
        try {
          const analysis = await generateAIFeedback(pitchData)
          updatePitch(id, analysis)
          setPitch(prev => ({ ...prev, ...analysis }))
        } catch (error) {
          console.error('AI analysis failed:', error)
        } finally {
          setAnalyzing(false)
        }
      }, 3000)
    }
  }, [id])

  if (!pitch) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <p className="text-dark-text-secondary">Pitch not found</p>
        </div>
      </div>
    )
  }

  const isOwner = pitch.userId === user.userId
  const hasAnalysis = pitch.aiAnalysisScore || pitch.aiFeedback

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-dark-text-secondary hover:text-dark-text-primary"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back
        </button>
        
        {user.role === 'investor' && !isOwner && (
          <div className="flex space-x-3">
            <button className="bg-dark-surface text-dark-text-primary px-4 py-2 rounded-md font-medium hover:bg-gray-700 transition-colors">
              Save for Later
            </button>
            <button className="bg-accent text-white px-4 py-2 rounded-md font-medium hover:opacity-90 transition-opacity">
              Express Interest
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Video Player */}
          <div className="bg-dark-surface rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-2xl font-semibold text-dark-text-primary">
                {pitch.title}
              </h1>
              <div className="flex items-center space-x-4">
                <div className="flex items-center text-dark-text-secondary">
                  <Eye className="w-4 h-4 mr-1" />
                  <span className="text-sm">{interactions.length} views</span>
                </div>
                {pitch.duration && (
                  <div className="flex items-center text-dark-text-secondary">
                    <Calendar className="w-4 h-4 mr-1" />
                    <span className="text-sm">{pitch.duration}</span>
                  </div>
                )}
              </div>
            </div>
            
            <VideoPlayer videoUrl={pitch.videoUrl} />
            
            {pitch.description && (
              <div className="mt-4">
                <h3 className="text-lg font-medium text-dark-text-primary mb-2">Description</h3>
                <p className="text-dark-text-secondary">{pitch.description}</p>
              </div>
            )}
          </div>

          {/* AI Analysis */}
          {(hasAnalysis || analyzing) && (
            <div className="bg-dark-surface rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-dark-text-primary">
                  AI Analysis
                </h2>
                <AIStatusIndicator 
                  status={analyzing ? 'analyzing' : 'completed'} 
                />
              </div>

              {analyzing ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent mx-auto mb-4"></div>
                  <p className="text-dark-text-secondary">Analyzing your pitch...</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Score */}
                  <div className="flex items-center justify-between p-4 bg-dark-bg rounded-lg">
                    <div>
                      <h3 className="text-lg font-medium text-dark-text-primary">Overall Score</h3>
                      <p className="text-dark-text-secondary">Based on clarity, structure, and delivery</p>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-accent">
                        {pitch.aiAnalysisScore}/100
                      </div>
                      <div className="flex items-center mt-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.round(pitch.aiAnalysisScore / 20)
                                ? 'text-yellow-500 fill-current'
                                : 'text-gray-400'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Feedback */}
                  {pitch.aiFeedback && (
                    <div className="space-y-4">
                      {pitch.aiFeedback.strengths && pitch.aiFeedback.strengths.length > 0 && (
                        <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                          <div className="flex items-center mb-2">
                            <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                            <h4 className="font-medium text-green-400">Strengths</h4>
                          </div>
                          <ul className="space-y-1">
                            {pitch.aiFeedback.strengths.map((strength, index) => (
                              <li key={index} className="text-green-300 text-sm">• {strength}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {pitch.aiFeedback.improvements && pitch.aiFeedback.improvements.length > 0 && (
                        <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                          <div className="flex items-center mb-2">
                            <AlertTriangle className="w-5 h-5 text-yellow-500 mr-2" />
                            <h4 className="font-medium text-yellow-400">Areas for Improvement</h4>
                          </div>
                          <ul className="space-y-1">
                            {pitch.aiFeedback.improvements.map((improvement, index) => (
                              <li key={index} className="text-yellow-300 text-sm">• {improvement}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {pitch.aiFeedback.suggestions && pitch.aiFeedback.suggestions.length > 0 && (
                        <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                          <div className="flex items-center mb-2">
                            <Lightbulb className="w-5 h-5 text-blue-500 mr-2" />
                            <h4 className="font-medium text-blue-400">Suggestions</h4>
                          </div>
                          <ul className="space-y-1">
                            {pitch.aiFeedback.suggestions.map((suggestion, index) => (
                              <li key={index} className="text-blue-300 text-sm">• {suggestion}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Pitch Info */}
          <div className="bg-dark-surface rounded-lg p-6">
            <h3 className="text-lg font-semibold text-dark-text-primary mb-4">
              Pitch Details
            </h3>
            <div className="space-y-3">
              <div className="flex items-center">
                <Building className="w-5 h-5 text-dark-text-secondary mr-3" />
                <div>
                  <p className="text-sm text-dark-text-secondary">Industry</p>
                  <p className="text-dark-text-primary">{pitch.industry}</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <TrendingUp className="w-5 h-5 text-dark-text-secondary mr-3" />
                <div>
                  <p className="text-sm text-dark-text-secondary">Stage</p>
                  <p className="text-dark-text-primary">{pitch.stage}</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <DollarSign className="w-5 h-5 text-dark-text-secondary mr-3" />
                <div>
                  <p className="text-sm text-dark-text-secondary">Seeking</p>
                  <p className="text-dark-text-primary">
                    ${pitch.seekingAmount?.toLocaleString() || 'Not specified'}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center">
                <Calendar className="w-5 h-5 text-dark-text-secondary mr-3" />
                <div>
                  <p className="text-sm text-dark-text-secondary">Uploaded</p>
                  <p className="text-dark-text-primary">
                    {new Date(pitch.uploadTimestamp).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Interaction Stats */}
          {isOwner && (
            <div className="bg-dark-surface rounded-lg p-6">
              <h3 className="text-lg font-semibold text-dark-text-primary mb-4">
                Performance
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Eye className="w-5 h-5 text-dark-text-secondary mr-2" />
                    <span className="text-dark-text-secondary">Views</span>
                  </div>
                  <span className="text-dark-text-primary font-medium">
                    {interactions.length}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Users className="w-5 h-5 text-dark-text-secondary mr-2" />
                    <span className="text-dark-text-secondary">Interested</span>
                  </div>
                  <span className="text-dark-text-primary font-medium">
                    {interactions.filter(i => i.status === 'interested').length}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <MessageSquare className="w-5 h-5 text-dark-text-secondary mr-2" />
                    <span className="text-dark-text-secondary">Messages</span>
                  </div>
                  <span className="text-dark-text-primary font-medium">
                    {interactions.filter(i => i.status === 'contacted').length}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default PitchView