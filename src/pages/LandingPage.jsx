import React from 'react'
import { useAuth } from '../contexts/AuthContext'
import { 
  Play, 
  TrendingUp, 
  Users, 
  Zap, 
  CheckCircle,
  ArrowRight
} from 'lucide-react'

function LandingPage() {
  const { setShowLoginModal } = useAuth()

  const features = [
    {
      icon: Play,
      title: 'Video Pitch Upload & Hosting',
      description: 'Upload your pitch videos securely and share them with investors asynchronously.'
    },
    {
      icon: TrendingUp,
      title: 'AI Pitch Analysis',
      description: 'Get instant feedback on your pitch delivery, structure, and key messages.'
    },
    {
      icon: Users,
      title: 'Smart Investor Matching',
      description: 'Connect with investors who match your industry, stage, and funding needs.'
    },
    {
      icon: Zap,
      title: 'Deal Flow Management',
      description: 'Track interactions, manage follow-ups, and streamline your fundraising pipeline.'
    }
  ]

  const benefits = [
    'Professional pitch hosting platform',
    'AI-powered feedback and scoring',
    'Curated investor network access',
    'Automated deal flow tracking',
    'Real-time analytics and insights',
    'Mobile-responsive design'
  ]

  return (
    <div className="min-h-screen bg-dark-bg">
      {/* Header */}
      <header className="bg-dark-surface border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">P</span>
              </div>
              <span className="text-xl font-bold text-dark-text-primary">
                PitchBridge<span className="text-accent">+</span>
              </span>
            </div>
            
            <button
              onClick={() => setShowLoginModal(true)}
              className="bg-accent text-white px-6 py-2 rounded-md font-medium hover:opacity-90 transition-opacity"
            >
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-dark-text-primary mb-6">
            Revolutionizing Founder-Investor{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary">
              Connections
            </span>
          </h1>
          
          <p className="text-xl text-dark-text-secondary mb-8 max-w-3xl mx-auto leading-relaxed">
            AI-Powered Pitch Analysis and Deal Flow Management for under-networked founders 
            to improve their pitches and connect with the right investors.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => setShowLoginModal(true)}
              className="bg-accent text-white px-8 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity flex items-center"
            >
              Start Your Journey
              <ArrowRight className="ml-2 w-5 h-5" />
            </button>
            <button className="text-accent border border-accent px-8 py-3 rounded-lg font-medium hover:bg-accent/10 transition-colors">
              Watch Demo
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-dark-surface">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-dark-text-primary mb-4">
              Everything You Need to Succeed
            </h2>
            <p className="text-xl text-dark-text-secondary max-w-2xl mx-auto">
              From pitch analysis to investor connections, we provide the tools 
              to streamline your fundraising journey.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div 
                  key={index}
                  className="bg-dark-bg rounded-lg p-6 hover:bg-gray-800 transition-colors"
                >
                  <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-lg font-semibold text-dark-text-primary mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-dark-text-secondary">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-dark-text-primary mb-6">
                Why Choose PitchBridge+?
              </h2>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-accent mr-3 flex-shrink-0" />
                    <span className="text-dark-text-secondary">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-dark-surface rounded-lg p-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-dark-text-primary mb-2">
                  Ready to Transform Your Fundraising?
                </h3>
                <p className="text-dark-text-secondary mb-6">
                  Join hundreds of founders who have improved their pitch success rate.
                </p>
                <button
                  onClick={() => setShowLoginModal(true)}
                  className="bg-accent text-white px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
                >
                  Get Started Today
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark-surface border-t border-gray-700 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-6 h-6 bg-gradient-to-br from-accent to-primary rounded flex items-center justify-center">
                <span className="text-white font-bold text-xs">P</span>
              </div>
              <span className="text-lg font-bold text-dark-text-primary">
                PitchBridge<span className="text-accent">+</span>
              </span>
            </div>
            <p className="text-dark-text-secondary">
              © 2024 PitchBridge+. Connecting Founders with Investors.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage