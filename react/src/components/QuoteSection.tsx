import React, { useRef, useEffect } from 'react'

const lerp = (start: number, target: number, factor: number): number => {
  return start + (target - start) * factor
}

const clamp = (min: number, max: number, value: number): number => {
  return Math.min(Math.max(value, min), max)
}

const QuoteSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null)
  const leftCloudRef = useRef<HTMLDivElement>(null)
  const rightCloudRef = useRef<HTMLDivElement>(null)

  // Current animated values stored in refs (no re-render)
  const leftCloudX = useRef(-200)
  const leftCloudOpacity = useRef(0)
  const leftCloudY = useRef(0)
  const rightCloudX = useRef(200)
  const rightCloudOpacity = useRef(0)
  const rightCloudY = useRef(0)

  useEffect(() => {
    const section = sectionRef.current
    const leftCloud = leftCloudRef.current
    const rightCloud = rightCloudRef.current

    if (!section || !leftCloud || !rightCloud) return

    let rafId: number

    const animate = () => {
      const rect = section.getBoundingClientRect()
      const windowHeight = window.innerHeight

      // Progress: 0 when section enters from bottom, 1 when it exits at top
      const progress = clamp(
        0,
        1,
        (windowHeight - rect.top) / (windowHeight + rect.height)
      )

      // Smooth cloud drift with improved easing
      const cloudSpeed = 0.08
      const cloudOffset = progress * cloudSpeed
      const cloudDirection = progress > 0.5 ? -1 : 1
      const cloudY = cloudDirection * cloudOffset

      // Left cloud: slides in from -200px when progress 0.12-0.92
      const leftVisible = progress >= 0.12 && progress <= 0.92
      const leftTargetX = leftVisible ? 0 : -200
      const leftTargetOpacity = leftVisible ? 1 : 0

      leftCloudX.current = lerp(leftCloudX.current, leftTargetX, 0.05)
      leftCloudOpacity.current = lerp(leftCloudOpacity.current, leftTargetOpacity, 0.05)
      leftCloudY.current = cloudY

      leftCloud.style.transform = `translate3d(${leftCloudX.current}px, ${leftCloudY.current}px, 0)`
      leftCloud.style.opacity = String(leftCloudOpacity.current)
      leftCloud.style.willChange = 'transform, opacity'

      // Right cloud: slides in from +200px (flipped)
      const rightVisible = progress >= 0.12 && progress <= 0.92
      const rightTargetX = rightVisible ? 0 : 200
      const rightTargetOpacity = rightVisible ? 1 : 0

      rightCloudX.current = lerp(rightCloudX.current, rightTargetX, 0.05)
      rightCloudOpacity.current = lerp(rightCloudOpacity.current, rightTargetOpacity, 0.05)
      rightCloudY.current = cloudY

      rightCloud.style.transform = `translate3d(${rightCloudX.current}px, ${rightCloudY.current}px, 0) scaleX(-1)`
      rightCloud.style.opacity = String(rightCloudOpacity.current)
      rightCloud.style.willChange = 'transform, opacity'

      rafId = requestAnimationFrame(animate)
    }

    rafId = requestAnimationFrame(animate)

    return () => {
      if (rafId) {
        cancelAnimationFrame(rafId)
      }
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="py-20 md:py-28 px-6">
      {/* Quote content */}
      <div className="relative z-20 max-w-4xl mx-auto px-6">
        <blockquote className="font-instrument text-white text-xl sm:text-2xl md:text-4xl lg:text-[42px] leading-[1.45] md:leading-[1.5]">
          "Viswa Agency was founded on a belief in marketing that honors your business. We pursue data-driven outcomes, strategic approaches, and sustainable growth. We take time to learn what matters to you before deciding what serves you best. No waste, no excess -- just marketing that delivers real ROI."
        </blockquote>
        <cite className="mt-6 md:mt-8 block text-white/80 text-sm md:text-base tracking-wide">
          Kasi Viswanath -- Founder
        </cite>
      </div>

    </section>
  )
}

export default QuoteSection