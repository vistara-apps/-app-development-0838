import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../contexts/AppContext'
import { 
  Search, 
  Filter, 
  Eye, 
  Star, 
  DollarSign, 
  Building, 
  TrendingUp,
  Play
} from 'lucide-react'
import PitchCard from '../components/PitchCard'
import Tag from '../components/Tag'

function InvestorDiscovery() {
  const { pitches } = useApp()
  const [searchQuery, setSearchQuery] = useState('')
  const [filters, setFilters] = useState({
    industry: 'all',
    stage: 'all',
    minAmount: '',
    maxAmount: ''
  })
  const [sortBy, setSortBy] = useState('recent')

  const industries = [
    'all', 'Technology', 'Healthcare', 'FinTech', 'E-commerce', 'SaaS', 
    'AI/ML', 'Biotech', 'CleanTech', 'EdTech', 'Gaming'
  ]

  const stages = ['all', 'Pre-Seed', 'Seed', 'Series A', 'Series B', 'Series C', 'Growth']

  const filteredPitches = pitches
    .filter(pitch => {
      const matchesSearch = !searchQuery || 
        pitch.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pitch.description?.toLowerCase().includes(searchQuery.toLowerCase())
      
      const matchesIndustry = filters.industry === 'all' || pitch.industry === filters.industry
      const matchesStage = filters.stage === 'all' || pitch.stage === filters.stage
      
      const matchesAmount = (!filters.minAmount || pitch.seekingAmount >= parseInt(filters.minAmount.replace(/,/g, ''))) &&
                           (!filters.maxAmount || pitch.seekingAmount <= parseInt(filters.maxAmount.replace(/,/g, '')))

      return matchesSearch && matchesIndustry && matchesStage && matchesAmount
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'recent':
          return new Date(b.uploadTimestamp) - new Date(a.uploadTimestamp)
        case 'score':
          return (b.aiAnalysisScore || 0) - (a.aiAnalysisScore || 0)
        case 'amount':
          return (b.seekingAmount || 0) - (a.seekingAmount || 0)
        default:
          return 0
      }
    })

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-dark-text-primary">Discover Startups</h1>
        <p className="text-dark-text-secondary mt-2">
          Find and connect with promising founders looking for investment
        </p>
      </div>

      {/* Search and Filters */}
      <div className="bg-dark-surface rounded-lg p-6 mb-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          {/* Search */}
          <div className="lg:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-dark-text-secondary w-5 h-5" />
              <input
                type="text"
                placeholder="Search pitches..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-dark-bg border border-gray-600 rounded-md text-dark-text-primary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
              />
            </div>
          </div>

          {/* Industry Filter */}
          <div>
            <select
              value={filters.industry}
              onChange={(e) => setFilters({...filters, industry: e.target.value})}
              className="w-full px-3 py-2 bg-dark-bg border border-gray-600 rounded-md text-dark-text-primary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
            >
              {industries.map(industry => (
                <option key={industry} value={industry}>
                  {industry === 'all' ? 'All Industries' : industry}
                </option>
              ))}
            </select>
          </div>

          {/* Stage Filter */}
          <div>
            <select
              value={filters.stage}
              onChange={(e) => setFilters({...filters, stage: e.target.value})}
              className="w-full px-3 py-2 bg-dark-bg border border-gray-600 rounded-md text-dark-text-primary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
            >
              {stages.map(stage => (
                <option key={stage} value={stage}>
                  {stage === 'all' ? 'All Stages' : stage}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Amount Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          <div>
            <label className="block text-sm font-medium text-dark-text-primary mb-1">
              Min Amount (USD)
            </label>
            <input
              type="text"
              placeholder="e.g., 100,000"
              value={filters.minAmount}
              onChange={(e) => setFilters({...filters, minAmount: e.target.value})}
              className="w-full px-3 py-2 bg-dark-bg border border-gray-600 rounded-md text-dark-text-primary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-dark-text-primary mb-1">
              Max Amount (USD)
            </label>
            <input
              type="text"
              placeholder="e.g., 5,000,000"
              value={filters.maxAmount}
              onChange={(e) => setFilters({...filters, maxAmount: e.target.value})}
              className="w-full px-3 py-2 bg-dark-bg border border-gray-600 rounded-md text-dark-text-primary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-dark-text-primary mb-1">
              Sort by
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-3 py-2 bg-dark-bg border border-gray-600 rounded-md text-dark-text-primary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
            >
              <option value="recent">Most Recent</option>
              <option value="score">Highest Score</option>
              <option value="amount">Funding Amount</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="flex items-center justify-between mb-6">
        <p className="text-dark-text-secondary">
          {filteredPitches.length} pitches found
        </p>
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-dark-text-secondary" />
          <span className="text-sm text-dark-text-secondary">
            Active filters: {Object.values(filters).filter(f => f && f !== 'all').length}
          </span>
        </div>
      </div>

      {filteredPitches.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredPitches.map((pitch) => (
            <div key={pitch.pitchId} className="bg-dark-surface rounded-lg p-6 hover:bg-gray-800 transition-colors">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <Link
                    to={`/pitch/${pitch.pitchId}`}
                    className="text-lg font-semibold text-dark-text-primary hover:text-accent transition-colors"
                  >
                    {pitch.title}
                  </Link>
                  {pitch.description && (
                    <p className="text-dark-text-secondary text-sm mt-1 line-clamp-2">
                      {pitch.description}
                    </p>
                  )}
                </div>
                {pitch.aiAnalysisScore && (
                  <div className="ml-4 flex items-center bg-accent/20 px-2 py-1 rounded">
                    <Star className="w-3 h-3 text-accent mr-1" />
                    <span className="text-xs text-accent font-medium">
                      {pitch.aiAnalysisScore}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                <Tag variant="secondary">{pitch.industry}</Tag>
                <Tag variant="outline">{pitch.stage}</Tag>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center text-dark-text-secondary text-sm">
                  <DollarSign className="w-4 h-4 mr-2" />
                  <span>Seeking ${pitch.seekingAmount?.toLocaleString()}</span>
                </div>
                <div className="flex items-center text-dark-text-secondary text-sm">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  <span>{pitch.stage} stage</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center text-dark-text-secondary text-sm">
                  <Eye className="w-4 h-4 mr-1" />
                  <span>
                    {new Date(pitch.uploadTimestamp).toLocaleDateString()}
                  </span>
                </div>
                <Link
                  to={`/pitch/${pitch.pitchId}`}
                  className="flex items-center text-accent hover:text-accent/80 font-medium text-sm"
                >
                  <Play className="w-4 h-4 mr-1" />
                  View Pitch
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <Search className="w-12 h-12 text-dark-text-secondary mx-auto mb-4" />
          <h3 className="text-lg font-medium text-dark-text-primary mb-2">
            No pitches found
          </h3>
          <p className="text-dark-text-secondary">
            Try adjusting your search criteria or filters
          </p>
        </div>
      )}
    </div>
  )
}

export default InvestorDiscovery