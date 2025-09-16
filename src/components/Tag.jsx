import React from 'react'
import clsx from 'clsx'

function Tag({ children, variant = 'primary' }) {
  return (
    <span className={clsx(
      'inline-flex items-center px-2 py-1 rounded text-xs font-medium',
      {
        'bg-accent/20 text-accent': variant === 'primary',
        'bg-dark-bg text-dark-text-secondary': variant === 'secondary',
        'border border-gray-600 text-dark-text-secondary': variant === 'outline'
      }
    )}>
      {children}
    </span>
  )
}

export default Tag