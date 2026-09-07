import React from 'react'
import Button from './Button'
import { Link } from 'react-router-dom'

interface PageHeaderProps {
  eyebrow: string
  title: string
  description: string
  cta?: { label: string; to: string }
}

const PageHeader: React.FC<PageHeaderProps> = ({ eyebrow, title, description, cta }) => {
  return (
    <section className="relative py-36 md:py-44 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-black/20" />
      <div className="relative max-w-4xl mx-auto text-center">
        <p className="text-ocean-light uppercase tracking-[0.3em] text-xs md:text-sm mb-4">
          {eyebrow}
        </p>
        <h1 className="font-instrument text-white text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight text-glow">
          {title}
        </h1>
        <p className="text-white/80 text-sm md:text-lg mt-6 md:mt-8 max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>
        {cta && (
          <div className="mt-8 md:mt-10">
            <Link to={cta.to}>
              <Button>{cta.label}</Button>
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}

export default PageHeader