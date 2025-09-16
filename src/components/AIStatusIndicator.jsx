import React from 'react'
import { Loader, CheckCircle, AlertTriangle } from 'lucide-react'

function AIStatusIndicator({ status, variant = 'analyzing' }) {
  const statusConfig = {
    analyzing: {
      icon: Loader,
      text: 'Analyzing...',
      className: 'text-accent animate-spin',
      bgClassName: 'bg-accent/20'
    },
    completed: {
      icon: CheckCircle,
      text: 'Analysis Complete',
      className: 'text-green-500',
      bgClassName: 'bg-green-500/20'
    },
    error: {
      icon: AlertTriangle,
      text: 'Analysis Failed',
      className: 'text-red-500',
      bgClassName: 'bg-red-500/20'
    }
  }

  const config = statusConfig[status] || statusConfig.analyzing
  const Icon = config.icon

  return (
    <div className={`inline-flex items-center px-3 py-1 rounded-full ${config.bgClassName}`}>
      <Icon className={`w-4 h-4 mr-2 ${config.className}`} />
      <span className={`text-sm font-medium ${config.className.replace('animate-spin', '')}`}>
        {config.text}
      </span>
    </div>
  )
}

export default AIStatusIndicator