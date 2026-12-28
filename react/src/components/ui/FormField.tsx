import React from 'react'

const fieldClasses =
  'bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:border-ocean-light transition-colors disabled:opacity-50'

interface FieldProps {
  id: string
  label: string
  required?: boolean
  error?: string
}

type TextFieldProps = FieldProps & React.InputHTMLAttributes<HTMLInputElement>

export const TextField: React.FC<TextFieldProps> = ({ id, label, required, error, ...props }) => (
  <div className="flex flex-col gap-2">
    <label htmlFor={id} className="text-white/70 text-xs uppercase tracking-[0.2em]">
      {label}
    </label>
    <input id={id} required={required} aria-invalid={Boolean(error)} className={fieldClasses} {...props} />
    {error && <p className="text-red-300 text-xs">{error}</p>}
  </div>
)

type TextAreaFieldProps = FieldProps & React.TextareaHTMLAttributes<HTMLTextAreaElement>

export const TextAreaField: React.FC<TextAreaFieldProps> = ({ id, label, required, error, ...props }) => (
  <div className="flex flex-col gap-2">
    <label htmlFor={id} className="text-white/70 text-xs uppercase tracking-[0.2em]">
      {label}
    </label>
    <textarea id={id} required={required} aria-invalid={Boolean(error)} className={`${fieldClasses} resize-none`} {...props} />
    {error && <p className="text-red-300 text-xs">{error}</p>}
  </div>
)

type SelectFieldProps = FieldProps & React.SelectHTMLAttributes<HTMLSelectElement>

export const SelectField: React.FC<SelectFieldProps> = ({
  id,
  label,
  required,
  error,
  children,
  ...props
}) => (
  <div className="flex flex-col gap-2">
    <label htmlFor={id} className="text-white/70 text-xs uppercase tracking-[0.2em]">
      {label}
    </label>
    <select id={id} required={required} aria-invalid={Boolean(error)} className={fieldClasses} {...props}>
      {children}
    </select>
    {error && <p className="text-red-300 text-xs">{error}</p>}
  </div>
)
