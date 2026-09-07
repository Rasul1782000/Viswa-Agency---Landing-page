import React from 'react'
import PageHeader from '../components/PageHeader'

const posts = [
  {
    title: 'Why vanity metrics are quietly costing your business',
    excerpt:
      'Follower counts and impressions feel good, but they rarely pay the bills. Here\u2019s how to refocus your reporting on metrics that actually drive growth.',
    category: 'Strategy',
    date: 'August 2026',
    read: '6 min read',
    project: 'Growth audit for a D2C brand',
    image:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=60',
    alt: 'Business planning and reporting documents',
  },
  {
    title: 'The disciplined approach to SEO that compounds results',
    excerpt:
      'Organic growth is a compounding asset. A practical framework for technical audits, content architecture, and authority that compounds month over month.',
    category: 'SEO',
    date: 'July 2026',
    read: '8 min read',
    project: 'Local SEO campaign for a Chennai clinic',
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=60',
    alt: 'Code on a laptop screen',
  },
  {
    title: 'Paid media in 2026: CAC, ROAS, and the path to scale',
    excerpt:
      'The cost of attention keeps rising. How smart budget allocation and signal-driven targeting keep acquisition costs in check.',
    category: 'Paid Media',
    date: 'June 2026',
    read: '7 min read',
    project: 'Paid funnels for a SaaS startup',
    image:
      'https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&w=800&q=60',
    alt: 'Ad campaign ads visible on a device screen',
  },
  {
    title: 'Learning what matters before deciding what serves you best',
    excerpt:
      'Great marketing starts with deep listening. Why discovery conversations beat guesswork, and how we structure them for real insight.',
    category: 'Philosophy',
    date: 'May 2026',
    read: '5 min read',
    project: 'Discovery process for a retail chain',
    image:
      'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=800&q=60',
    alt: 'Team collaborating around a table',
  },
  {
    title: 'Email lifecycle: never lose a lead again',
    excerpt:
      'Most businesses leave revenue on the table after the first contact. A lifecycle framework for nurturing, retention, and win-back.',
    category: 'Email',
    date: 'April 2026',
    read: '6 min read',
    project: 'Lifecycle builds for an ecommerce brand',
    image:
      'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=800&q=60',
    alt: 'Professional working on a laptop in an office',
  },
  {
    title: 'Sustainable growth: marketing that lasts',
    excerpt:
      'Short-term hacks create fragile businesses. What sustainable, compounding growth really looks like across the full funnel.',
    category: 'Growth',
    date: 'March 2026',
    read: '9 min read',
    project: 'Growth roadmap for a local services firm',
    image:
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=60',
    alt: 'Team working on laptops with data on screen',
  },
]

const Journal: React.FC = () => {
  return (
    <>
      <PageHeader
        eyebrow="Journal"
        title="Insights on growth, strategy, and honest marketing"
        description="Notes from the team at Viswa Agency on data-driven outcomes, strategic discipline, and sustainable growth."
      />

      <section className="py-20 md:py-28 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {posts.map((post) => (
              <article key={post.title} className="liquid-glass rounded-3xl overflow-hidden flex flex-col">
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.alt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
                  <span className="absolute top-4 left-5 text-ocean-light uppercase tracking-[0.25em] text-xs">
                    {post.category}
                  </span>
                </div>
                <div className="p-7 md:p-8 flex flex-col flex-1">
                  <h2 className="font-instrument text-white text-xl md:text-2xl leading-snug">
                    {post.title}
                  </h2>
                  <p className="text-white/60 text-sm mt-3 leading-relaxed flex-1">{post.excerpt}</p>
                  <p className="text-ocean-light/80 text-xs mt-4 uppercase tracking-widest">
                    Project: {post.project}
                  </p>
                  <div className="mt-5 pt-5 border-t border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-3 text-white/50 text-xs">
                      <span>{post.date}</span>
                      <span>·</span>
                      <span>{post.read}</span>
                    </div>
                    <span className="text-white hover:text-ocean-light transition-colors text-sm cursor-pointer">
                      Read article &rarr;
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Journal