import React from 'react'
import PageHeader from '../../components/PageHeader'
import { ApiMessage } from '../../components/ui/ApiMessage'
import { api } from '../../api/client'
import { processSteps } from '../../constants/site'
import { useApiData } from '../../hooks/useApiData'

const Services: React.FC = () => {
  const { data: services, loading, error } = useApiData(() => api.getServices())

  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Marketing that delivers real ROI"
        description="A full-stack digital marketing partner. We align every channel to a measurable business outcome — no waste, no excess."
      />

      <section className="py-20 md:py-28 px-6">
        <div className="max-w-6xl mx-auto">
          {loading && <ApiMessage kind="info" message="Loading services…" />}
          {error && <ApiMessage message={error} />}

          {!loading && !error && services && (
            <div className="grid md:grid-cols-2 gap-6 md:gap-8">
              {services.map((service) => (
                <article key={service.id} className="liquid-glass rounded-3xl overflow-hidden">
                  <div className="relative h-52 md:h-56 overflow-hidden">
                    {service.image && (
                      <img
                        src={service.image}
                        alt={`${service.name} visual`}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
                    <p className="absolute bottom-4 left-8 text-ocean-light uppercase tracking-[0.3em] text-xs">
                      {service.tagline ?? service.category}
                    </p>
                  </div>
                  <div className="p-8 md:p-10">
                    <h2 className="font-instrument text-white text-2xl md:text-3xl leading-snug">
                      {service.name}
                    </h2>
                    <p className="text-white/65 text-sm md:text-base mt-4 leading-relaxed">
                      {service.description}
                    </p>
                    <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {service.points.map((point) => (
                        <li key={point} className="flex items-start gap-2 text-white/70 text-sm">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-ocean-light shrink-0" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Process strip */}
      <section className="py-20 md:py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-white/70 uppercase tracking-[0.3em] text-xs mb-3">How we work</p>
          <div className="grid sm:grid-cols-3 gap-8 mt-10">
            {processSteps.map((item) => (
              <div key={item.step}>
                <p className="text-white/50 font-instrument text-3xl">{item.step}</p>
                <h3 className="text-white font-semibold text-lg mt-2 tracking-wide">{item.label}</h3>
                <p className="text-white/70 text-sm mt-2 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Services
