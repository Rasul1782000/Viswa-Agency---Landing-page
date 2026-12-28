import React from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../../components/PageHeader'
import { ApiMessage } from '../../components/ui/ApiMessage'
import { api } from '../../api/client'
import { useApiData } from '../../hooks/useApiData'
import type { JournalEntry } from '../../types/api'

const formatMonthYear = (isoDate: string): string =>
  new Intl.DateTimeFormat('en-US', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(isoDate))

export const JournalCard: React.FC<{ post: JournalEntry }> = ({ post }) => (
  <article className="liquid-glass rounded-3xl overflow-hidden flex flex-col">
    <div className="relative h-44 overflow-hidden">
      {post.image && (
        <img
          src={post.image}
          alt={`${post.title} cover`}
          loading="lazy"
          className="w-full h-full object-cover"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
      {post.category && (
        <span className="absolute top-4 left-5 text-ocean-light uppercase tracking-[0.25em] text-xs">
          {post.category}
        </span>
      )}
    </div>
    <div className="p-7 md:p-8 flex flex-col flex-1">
      <h2 className="font-instrument text-white text-xl md:text-2xl leading-snug">
        <Link to={`/journal/${post.id}`} className="hover:text-ocean-light transition-colors">
          {post.title}
        </Link>
      </h2>
      <p className="text-white/60 text-sm mt-3 leading-relaxed flex-1">{post.excerpt}</p>
      {post.project && (
        <p className="text-ocean-light/80 text-xs mt-4 uppercase tracking-widest">
          Project: {post.project}
        </p>
      )}
      <div className="mt-5 pt-5 border-t border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-3 text-white/50 text-xs">
          <span>{formatMonthYear(post.published_at)}</span>
          {post.read_time && (
            <>
              <span>·</span>
              <span>{post.read_time}</span>
            </>
          )}
        </div>
        <Link
          to={`/journal/${post.id}`}
          className="text-white hover:text-ocean-light transition-colors text-sm"
        >
          Read article &rarr;
        </Link>
      </div>
    </div>
  </article>
)

const Journal: React.FC = () => {
  const { data: posts, loading, error } = useApiData(() => api.getJournal())

  return (
    <>
      <PageHeader
        eyebrow="Journal"
        title="Insights on growth, strategy, and honest marketing"
        description="Notes from the team at Viswa Agency on data-driven outcomes, strategic discipline, and sustainable growth."
      />

      <section className="py-20 md:py-28 px-6">
        <div className="max-w-6xl mx-auto">
          {loading && <ApiMessage kind="info" message="Loading journal…" />}
          {error && <ApiMessage message={error} />}

          {!loading && !error && posts && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {posts.map((post) => (
                <JournalCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}

export default Journal
