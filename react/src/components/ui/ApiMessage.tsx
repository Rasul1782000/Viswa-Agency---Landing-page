import React from 'react'

interface ApiMessageProps {
  message: string
  kind?: 'error' | 'info'
}

export const ApiMessage: React.FC<ApiMessageProps> = ({ message, kind = 'error' }) => (
  <div
    role={kind === 'error' ? 'alert' : 'status'}
    className={`rounded-xl border px-4 py-3 text-sm ${
      kind === 'error'
        ? 'border-red-400/30 bg-red-500/10 text-red-200'
        : 'border-ocean-light/30 bg-ocean-mid/20 text-white/80'
    }`}
  >
    {message}
  </div>
)
