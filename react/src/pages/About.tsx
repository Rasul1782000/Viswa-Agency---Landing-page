import React from 'react'
import PageHeader from '../components/PageHeader'

const values = [
  {
    title: 'Data-Driven',
    description:
      'Every decision is anchored in measurable outcomes. We pursue metrics that matter and report honestly.',
  },
  {
    title: 'Strategic Discipline',
    description:
      'No waste, no excess. Each dollar and hour is spent only where it drives sustainable growth.',
  },
  {
    title: 'Honoring Your Business',
    description:
      'We take the time to learn what matters to you before deciding what serves you best.',
  },
  {
    title: 'Real ROI',
    description:
      'Impact over vanity. We build marketing that delivers returns you can measure and reinvest.',
  },
]

const About: React.FC = () => {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="Built on a belief in marketing that honors your business"
        description="Viswa Agency was founded by Kasi Viswanath with a conviction that digital marketing should be data-driven, strategic, and sustainable — never wasteful, never transactional."
      />

      {/* Story / Founder */}
      <section className="py-20 md:py-28 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 md:gap-16 items-start">
          <div>
            <div className="liquid-glass rounded-3xl overflow-hidden mb-8 md:mb-10">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=60"
                alt="The Viswa Agency team collaborating during a strategy session"
                loading="lazy"
                className="w-full h-56 md:h-64 object-cover"
              />
              <p className="px-6 py-4 text-white/50 text-xs uppercase tracking-widest">
                Strategy sessions that start with listening
              </p>
            </div>
            <h2 className="font-instrument text-white text-3xl md:text-5xl leading-tight">
              The founder&apos;s story
            </h2>
            <div className="mt-6 space-y-5 text-white/70 text-sm md:text-base leading-relaxed">
              <p>
                <span className="text-white font-medium">Kasi Viswanath</span> founded Viswa Agency on
                a simple conviction: marketing should serve the business, not the other way around.
                Coming from an analytical background, Kasi saw too many campaigns chasing vanity
                metrics while real growth stalled.
              </p>
              <p>
                That experience shaped our operating philosophy. We learn what matters to you before
                we recommend anything. We align every channel to a measurable outcome. And we keep our
                work disciplined — no waste, no excess.
              </p>
              <p>
                Today, we help brands across industries build sustainable growth engines through SEO,
                paid media, content, social, email, and web experiences — always guided by the data.
              </p>
            </div>
          </div>

          <div className="liquid-glass rounded-3xl p-8 md:p-10">
            <p className="text-ocean-light uppercase text-xs tracking-[0.3em]">Mission</p>
            <p className="font-instrument text-white text-2xl md:text-3xl leading-snug mt-3">
              &quot;We pursue data-driven outcomes, strategic approaches, and sustainable growth.&quot;
            </p>
            <div className="mt-8 pt-6 border-t border-white/10">
              <p className="text-white text-sm font-medium tracking-wide">Kasi Viswanath</p>
              <p className="text-white/60 text-xs mt-1 uppercase tracking-widest">Founder, Viswa Agency</p>
            </div>
          </div>
        </div>
      </section>

      {/* Location & Contact */}
      <section className="py-20 md:py-28 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <p className="text-ocean-light uppercase tracking-[0.3em] text-xs text-center md:text-sm mb-3">
            Visit us
          </p>
          <h2 className="font-instrument text-white text-3xl md:text-6xl text-center mb-14 md:mb-16">
            Our Location
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-2 grid sm:grid-cols-2 gap-8 md:gap-12">
              <div>
                <p className="text-white/70 text-xs uppercase tracking-[0.2em] mb-3">
                  Office address
                </p>
                <p className="text-white text-sm leading-relaxed">
                  Vasantham Complex, Salai St, near Raj Plastic, Ramanathapuram, Tamil Nadu 623501, India
                </p>
              </div>
              <div>
                <p className="text-white/70 text-xs uppercase tracking-[0.2em] mb-3">
                  Phone
                </p>
                <a href="tel:+917418023787" className="text-white text-sm hover:text-ocean-light transition-colors">
                  +91 74180 23787
                </a>
              </div>
            </div>
            <div className="rounded-3xl p-8 md:p-10 flex flex-col justify-center">
              <p className="font-instrument text-white text-xl md:text-2xl leading-snug">
                &quot;We take time to learn what matters to you before deciding what serves you best.&quot;
              </p>
              <p className="text-white/70 text-sm mt-4">Kasi Viswanath — Founder</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-28 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <p className="text-ocean-light uppercase tracking-[0.3em] text-xs text-center md:text-sm mb-3">
            What we stand for
          </p>
          <h2 className="font-instrument text-white text-3xl md:text-6xl text-center mb-14 md:mb-16">
            Our founding principles
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <div key={value.title} className="liquid-glass rounded-3xl p-7 md:p-8">
                <h3 className="text-white font-semibold text-lg tracking-wide mb-3">{value.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="py-20 md:py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-instrument text-white text-3xl md:text-5xl leading-tight">
            Let&apos;s build something that lasts
          </h2>
          <p className="text-white/80 text-sm md:text-lg mt-5">
            Learn what matters to your business, then grow it with discipline.
          </p>
        </div>
      </section>
    </>
  )
}

export default About