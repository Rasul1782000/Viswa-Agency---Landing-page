import React from 'react'
import PageHeader from '../components/PageHeader'

const services = [
  {
    title: 'Search Engine Optimization',
    tagline: 'Own the search results.',
    description:
      'Technical audits, on-page optimization, content architecture, and authority building that compound your rankings and drive qualified organic traffic.',
    points: ['Keyword research & strategy', 'Technical & on-page SEO', 'Content optimization', 'Analytics & reporting'],
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=60',
    alt: 'SEO analytics dashboard showing performance data',
  },
  {
    title: 'Paid Media',
    tagline: 'Invest where it converts.',
    description:
      'Precision campaigns across Google, Meta, LinkedIn, and programmatic channels, engineered around CAC, ROAS, and sustainable scale.',
    points: ['Google & Meta ads', 'LinkedIn & B2B campaigns', 'Retargeting funnels', 'Budget & bid optimization'],
    image:
      'https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&w=1000&q=60',
    alt: 'Paid media campaign performance on a laptop screen',
  },
  {
    title: 'Social Media Marketing',
    tagline: 'Build communities that buy.',
    description:
      'Channel strategy, content calendars, and community management that turn followers into customers and customers into advocates.',
    points: ['Channel strategy', 'Content calendars', 'Community management', 'Influencer partnerships'],
    image:
      'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&w=1000&q=60',
    alt: 'Social media icons on a smartphone screen',
  },
  {
    title: 'Content Marketing',
    tagline: 'Stories that convert.',
    description:
      'Editorial planning, long-form assets, and thought-leadership content that positions your brand as the answer to your market\u2019s questions.',
    points: ['Editorial planning', 'Blogs & long-form assets', 'Case studies & whitepapers', 'Distribution strategy'],
    image:
      'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1000&q=60',
    alt: 'Writing notes with a fountain pen on paper',
  },
  {
    title: 'Email & Lifecycle Marketing',
    tagline: 'Never lose a lead again.',
    description:
      'Nurture sequences, segmentation, and lifecycle campaigns that move prospects through the funnel and grow repeat revenue.',
    points: ['Nurture sequences', 'Segmentation & automation', 'Newsletters', 'Retention & win-back'],
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=60',
    alt: 'Marketing analytics on a laptop with charts',
  },
  {
    title: 'Web Design & Conversion',
    tagline: 'Turn traffic into revenue.',
    description:
      'High-converting websites, landing pages, and conversion-rate optimization grounded in user research and clean, fast builds.',
    points: ['Conversion-focused builds', 'Landing page design', 'CRO & A/B testing', 'Performance optimization'],
    image:
      'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1000&q=60',
    alt: 'Web design workspace with a laptop showing a website',
  },
]

const Services: React.FC = () => {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Marketing that delivers real ROI"
        description="A full-stack digital marketing partner. We align every channel to a measurable business outcome — no waste, no excess."
      />

      <section className="py-20 md:py-28 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            {services.map((service) => (
              <article key={service.title} className="liquid-glass rounded-3xl overflow-hidden">
                <div className="relative h-52 md:h-56 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.alt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
                  <p className="absolute bottom-4 left-8 text-ocean-light uppercase tracking-[0.3em] text-xs">
                    {service.tagline}
                  </p>
                </div>
                <div className="p-8 md:p-10">
                  <h2 className="font-instrument text-white text-2xl md:text-3xl leading-snug">
                    {service.title}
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
        </div>
      </section>

      {/* Process strip */}
      <section className="py-20 md:py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-white/70 uppercase tracking-[0.3em] text-xs mb-3">How we work</p>
          <div className="grid sm:grid-cols-3 gap-8 mt-10">
            {[
              { step: '01', label: 'Listen', text: 'We learn what matters to your business before recommending anything.' },
              { step: '02', label: 'Strategize', text: 'Every channel is aligned to a measurable business outcome.' },
              { step: '03', label: 'Execute', text: 'Disciplined execution, honest reporting, and sustainable growth.' },
            ].map((item) => (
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