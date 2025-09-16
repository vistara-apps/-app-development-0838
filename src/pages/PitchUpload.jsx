import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useApp } from '../contexts/AppContext'
import { 
  Upload, 
  Play, 
  FileVideo, 
  AlertCircle,
  CheckCircle,
  Loader
} from 'lucide-react'

function PitchUpload() {
  const { user } = useAuth()
  const { addPitch } = useApp()
  const navigate = useNavigate()
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    industry: 'Technology',
    stage: 'Pre-Seed',
    seekingAmount: '',
    duration: ''
  })
  
  const [videoFile, setVideoFile] = useState(null)
  const [videoPreview, setVideoPreview] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [uploadComplete, setUploadComplete] = useState(false)

  const industries = [
    'Technology', 'Healthcare', 'FinTech', 'E-commerce', 'SaaS', 
    'AI/ML', 'Biotech', 'CleanTech', 'EdTech', 'Gaming', 'Other'
  ]

  const stages = [
    'Pre-Seed', 'Seed', 'Series A', 'Series B', 'Series C', 'Growth'
  ]

  const handleVideoUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      setVideoFile(file)
      const previewUrl = URL.createObjectURL(file)
      setVideoPreview(previewUrl)
      
      // Get video duration
      const video = document.createElement('video')
      video.preload = 'metadata'
      video.onloadedmetadata = () => {
        const duration = Math.round(video.duration)
        setFormData(prev => ({ ...prev, duration: `${duration}s` }))
        window.URL.revokeObjectURL(video.src)
      }
      video.src = previewUrl
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!videoFile) return

    setUploading(true)

    try {
      // Simulate upload delay
      await new Promise(resolve => setTimeout(resolve, 2000))

      // Create mock video URL (in real app, this would be from cloud storage)
      const videoUrl = videoPreview

      const pitchData = {
        ...formData,
        userId: user.userId,
        videoUrl,
        transcript: '', // Would be populated by AI transcription
        seekingAmount: parseInt(formData.seekingAmount.replace(/,/g, ''))
      }

      const newPitch = addPitch(pitchData)
      setUploadComplete(true)

      // Start AI analysis simulation
      setTimeout(() => {
        navigate(`/pitch/${newPitch.pitchId}`)
      }, 1500)

    } catch (error) {
      console.error('Upload error:', error)
    } finally {
      setUploading(false)
    }
  }

  if (uploadComplete) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="bg-dark-surface rounded-lg p-8">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-dark-text-primary mb-2">
            Upload Complete!
          </h2>
          <p className="text-dark-text-secondary mb-6">
            Your pitch has been uploaded successfully. Our AI is now analyzing your presentation.
          </p>
          <div className="flex items-center justify-center space-x-2 text-accent">
            <Loader className="w-5 h-5 animate-spin" />
            <span>Analyzing pitch...</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-dark-text-primary">Upload Your Pitch</h1>
        <p className="text-dark-text-secondary mt-2">
          Share your vision with investors and get AI-powered feedback
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Video Upload */}
          <div className="bg-dark-surface rounded-lg p-6">
            <h2 className="text-xl font-semibold text-dark-text-primary mb-4">
              Pitch Video
            </h2>
            
            {!videoFile ? (
              <div className="border-2 border-dashed border-gray-600 rounded-lg p-8 text-center">
                <Upload className="w-12 h-12 text-dark-text-secondary mx-auto mb-4" />
                <h3 className="text-lg font-medium text-dark-text-primary mb-2">
                  Upload your pitch video
                </h3>
                <p className="text-dark-text-secondary mb-4">
                  MP4, MOV, or AVI up to 100MB
                </p>
                <label className="bg-accent text-white px-6 py-2 rounded-md font-medium hover:opacity-90 transition-opacity cursor-pointer">
                  Choose File
                  <input
                    type="file"
                    accept="video/*"
                    onChange={handleVideoUpload}
                    className="hidden"
                  />
                </label>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="relative">
                  <video
                    src={videoPreview}
                    controls
                    className="w-full rounded-lg"
                    style={{ maxHeight: '300px' }}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-dark-text-secondary">
                    <FileVideo className="w-4 h-4 mr-2" />
                    <span className="text-sm">{videoFile.name}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setVideoFile(null)
                      setVideoPreview(null)
                    }}
                    className="text-red-400 hover:text-red-300 text-sm"
                  >
                    Remove
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Pitch Details */}
          <div className="bg-dark-surface rounded-lg p-6">
            <h2 className="text-xl font-semibold text-dark-text-primary mb-4">
              Pitch Details
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-dark-text-primary mb-1">
                  Pitch Title *
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  className="w-full px-3 py-2 bg-dark-bg border border-gray-600 rounded-md text-dark-text-primary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                  placeholder="e.g., Revolutionary AI Platform for Healthcare"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-dark-text-primary mb-1">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  rows={3}
                  className="w-full px-3 py-2 bg-dark-bg border border-gray-600 rounded-md text-dark-text-primary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                  placeholder="Brief description of your startup..."
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-dark-text-primary mb-1">
                    Industry *
                  </label>
                  <select
                    value={formData.industry}
                    onChange={(e) => setFormData({...formData, industry: e.target.value})}
                    className="w-full px-3 py-2 bg-dark-bg border border-gray-600 rounded-md text-dark-text-primary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                    required
                  >
                    {industries.map(industry => (
                      <option key={industry} value={industry}>{industry}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-dark-text-primary mb-1">
                    Stage *
                  </label>
                  <select
                    value={formData.stage}
                    onChange={(e) => setFormData({...formData, stage: e.target.value})}
                    className="w-full px-3 py-2 bg-dark-bg border border-gray-600 rounded-md text-dark-text-primary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                    required
                  >
                    {stages.map(stage => (
                      <option key={stage} value={stage}>{stage}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-dark-text-primary mb-1">
                  Seeking Amount (USD) *
                </label>
                <input
                  type="text"
                  value={formData.seekingAmount}
                  onChange={(e) => setFormData({...formData, seekingAmount: e.target.value})}
                  className="w-full px-3 py-2 bg-dark-bg border border-gray-600 rounded-md text-dark-text-primary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                  placeholder="e.g., 1,000,000"
                  required
                />
              </div>
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="bg-dark-surface rounded-lg p-6">
          <div className="flex items-start space-x-3 mb-6">
            <AlertCircle className="w-5 h-5 text-yellow-500 mt-0.5" />
            <div>
              <h3 className="text-sm font-medium text-dark-text-primary">
                What happens next?
              </h3>
              <ul className="text-sm text-dark-text-secondary mt-1 space-y-1">
                <li>• Your video will be processed and hosted securely</li>
                <li>• AI will analyze your pitch for feedback and scoring</li>
                <li>• Matching investors will be notified based on your criteria</li>
                <li>• You'll receive a detailed analysis report</li>
              </ul>
            </div>
          </div>

          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="px-6 py-2 border border-gray-600 text-dark-text-primary rounded-md font-medium hover:bg-dark-bg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!videoFile || !formData.title || uploading}
              className="bg-accent text-white px-6 py-2 rounded-md font-medium hover:opacity-90 disabled:opacity-50 transition-opacity flex items-center"
            >
              {uploading ? (
                <>
                  <Loader className="w-4 h-4 mr-2 animate-spin" />
                  Uploading...
                </>
              ) : (
                <>
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Pitch
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}

export default PitchUpload