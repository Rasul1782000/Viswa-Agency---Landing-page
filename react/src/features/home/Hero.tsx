import React from 'react'
import { site } from '../../constants/site'

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={site.heroVideoUrl} type="video/mp4" />
      </video>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/20" />

      {/* Center content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center -mt-[120px] px-4">
        <h1 className="font-instrument text-white text-[36px] md:text-7xl lg:text-[110px] leading-[0.9] tracking-tight text-center text-glow">
          Strategy. Execution. Impact.
        </h1>
        <p className="text-white/70 text-sm md:text-base text-center mt-5 md:mt-7 max-w-xl">
          Data-driven digital marketing that accelerates growth and amplifies your brand&apos;s impact.
        </p>
      </div>
    </section>
  )
}

export default Hero
