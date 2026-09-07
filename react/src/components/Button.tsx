import React from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
  variant?: 'primary' | 'outline'
}

const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseClasses = 'px-8 py-3.5 rounded-full font-medium text-sm tracking-wide transition-all duration-300 font-inter'
  
  const variantClasses = variant === 'primary'
    ? 'bg-white text-black hover:bg-white/90 button-glow'
    : 'border border-white/20 text-white hover:bg-white/10'

  return (
    <button
      className={`${baseClasses} ${variantClasses} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button
