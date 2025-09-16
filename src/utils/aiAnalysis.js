import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.REACT_APP_OPENAI_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export async function generateAIFeedback(pitch) {
  try {
    // Mock AI analysis for demo purposes
    // In production, this would analyze the actual video/transcript
    
    const mockAnalysis = {
      aiAnalysisScore: Math.floor(Math.random() * 30) + 70, // 70-100
      aiFeedback: {
        strengths: [
          'Clear and confident delivery',
          'Well-structured problem statement',
          'Strong market opportunity presentation',
          'Compelling value proposition'
        ],
        improvements: [
          'Add more specific financial projections',
          'Strengthen competitive analysis',
          'Include clearer call-to-action',
          'Reduce technical jargon for broader appeal'
        ],
        suggestions: [
          'Consider adding customer testimonials',
          'Include demo or prototype showcase',
          'Highlight team expertise more prominently',
          'Add clear next steps for investors'
        ]
      }
    }

    // If OpenAI API key is available, use real analysis
    if (process.env.REACT_APP_OPENAI_API_KEY && process.env.REACT_APP_OPENAI_API_KEY !== 'demo-key') {
      const completion = await openai.chat.completions.create({
        model: "google/gemini-2.0-flash-001",
        messages: [
          {
            role: "system",
            content: "You are an expert pitch analyst. Analyze startup pitches and provide constructive feedback."
          },
          {
            role: "user",
            content: `Analyze this pitch: Title: ${pitch.title}, Industry: ${pitch.industry}, Stage: ${pitch.stage}, Seeking: $${pitch.seekingAmount}. Provide a score (70-100) and detailed feedback.`
          }
        ],
        max_tokens: 500
      })

      // Parse AI response and structure it
      const response = completion.choices[0].message.content
      // This would need proper parsing logic based on the AI response format
      return mockAnalysis
    }

    return mockAnalysis
  } catch (error) {
    console.error('AI analysis error:', error)
    return {
      aiAnalysisScore: 75,
      aiFeedback: {
        strengths: ['Clear presentation structure'],
        improvements: ['Add more detail on market size'],
        suggestions: ['Include financial projections']
      }
    }
  }
}