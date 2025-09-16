import React, { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext()

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}

export function AppProvider({ children }) {
  const [pitches, setPitches] = useState([])
  const [investors, setInvestors] = useState([])
  const [interactions, setInteractions] = useState([])

  useEffect(() => {
    // Load initial data
    const savedPitches = localStorage.getItem('pitchbridge_pitches')
    const savedInvestors = localStorage.getItem('pitchbridge_investors')
    const savedInteractions = localStorage.getItem('pitchbridge_interactions')

    if (savedPitches) setPitches(JSON.parse(savedPitches))
    if (savedInvestors) setInvestors(JSON.parse(savedInvestors))
    if (savedInteractions) setInteractions(JSON.parse(savedInteractions))

    // Initialize with mock data if empty
    if (!savedInvestors) {
      const mockInvestors = [
        {
          userId: 'inv1',
          name: 'Sarah Chen',
          email: 'sarah@techvc.com',
          role: 'investor',
          profileData: {
            fund: 'TechVentures',
            investmentFocus: ['Technology', 'SaaS', 'AI'],
            investmentStage: ['Seed', 'Series A'],
            minInvestment: 100000,
            maxInvestment: 5000000,
            geography: ['North America', 'Europe']
          }
        },
        {
          userId: 'inv2',
          name: 'Michael Rodriguez',
          email: 'michael@growthfund.com',
          role: 'investor',
          profileData: {
            fund: 'Growth Capital Partners',
            investmentFocus: ['FinTech', 'Healthcare', 'E-commerce'],
            investmentStage: ['Series A', 'Series B'],
            minInvestment: 500000,
            maxInvestment: 15000000,
            geography: ['Global']
          }
        }
      ]
      setInvestors(mockInvestors)
      localStorage.setItem('pitchbridge_investors', JSON.stringify(mockInvestors))
    }
  }, [])

  const addPitch = (pitchData) => {
    const newPitch = {
      pitchId: Date.now().toString(),
      uploadTimestamp: new Date().toISOString(),
      aiAnalysisScore: null,
      aiFeedback: null,
      ...pitchData
    }
    
    const updatedPitches = [...pitches, newPitch]
    setPitches(updatedPitches)
    localStorage.setItem('pitchbridge_pitches', JSON.stringify(updatedPitches))
    
    return newPitch
  }

  const updatePitch = (pitchId, updates) => {
    const updatedPitches = pitches.map(pitch => 
      pitch.pitchId === pitchId ? { ...pitch, ...updates } : pitch
    )
    setPitches(updatedPitches)
    localStorage.setItem('pitchbridge_pitches', JSON.stringify(updatedPitches))
  }

  const addInteraction = (interactionData) => {
    const newInteraction = {
      interactionId: Date.now().toString(),
      viewTimestamp: new Date().toISOString(),
      ...interactionData
    }
    
    const updatedInteractions = [...interactions, newInteraction]
    setInteractions(updatedInteractions)
    localStorage.setItem('pitchbridge_interactions', JSON.stringify(updatedInteractions))
    
    return newInteraction
  }

  const getPitchById = (pitchId) => {
    return pitches.find(pitch => pitch.pitchId === pitchId)
  }

  const getInteractionsForPitch = (pitchId) => {
    return interactions.filter(interaction => interaction.pitchId === pitchId)
  }

  const getMatchingInvestors = (pitch) => {
    return investors.filter(investor => {
      const profile = investor.profileData
      if (!profile) return false

      // Match by industry
      const industryMatch = profile.investmentFocus?.includes(pitch.industry)
      
      // Match by stage
      const stageMatch = profile.investmentStage?.includes(pitch.stage)
      
      // Match by investment amount
      const amountMatch = pitch.seekingAmount >= profile.minInvestment && 
                         pitch.seekingAmount <= profile.maxInvestment

      return industryMatch && stageMatch && amountMatch
    })
  }

  const value = {
    pitches,
    investors,
    interactions,
    addPitch,
    updatePitch,
    addInteraction,
    getPitchById,
    getInteractionsForPitch,
    getMatchingInvestors
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}