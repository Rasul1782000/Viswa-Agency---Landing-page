import React from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
  variant?: 'primary' | 'outline'
  loading?: boolean
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  loading = false,
  disabled,
  className = '',
  ...props
}) => {
  const baseClasses =
    'px-8 py-3.5 rounded-full font-medium text-sm tracking-wide transition-all duration-300 font-inter disabled:opacity-60 disabled:cursor-not-allowed'

  const variantClasses =
    variant === 'primary'
      ? 'bg-white text-black hover:bg-white/90 button-glow'
      : 'border border-white/20 text-white hover:bg-white/10'

  return (
    <button
      className={`${baseClasses} ${variantClasses} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? 'Sending…' : children}
    </button>
  )
}

export default Button
