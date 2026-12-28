import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { ApiMessage } from '../../components/ui/ApiMessage'
import { api } from '../../api/client'
import { useApiData } from '../../hooks/useApiData'
import { site } from '../../constants/site'

const toParagraphs = (content: string): string[] =>
  content
    .split(/<\/p>/i)
    .map((part) => part.replace(/<[^>]*>/g, '').trim())
    .filter(Boolean)

const JournalArticle: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const { data: post, loading, error } = useApiData(() =>
    id ? api.getJournalEntry(id) : Promise.reject(new Error('Invalid article link.')),
  )

  return (
    <article className="py-36 md:py-44 px-6">
      <div className="max-w-3xl mx-auto">
        <Link to="/journal" className="text-ocean-light text-xs uppercase tracking-[0.25em] hover:text-white transition-colors">
          &larr; Back to Journal
        </Link>

        {loading && <div className="mt-10"><ApiMessage kind="info" message="Loading article…" /></div>}
        {error && <div className="mt-10"><ApiMessage message={error} /></div>}

        {!loading && !error && post && (
          <>
            {post.category && (
              <p className="text-ocean-light uppercase tracking-[0.3em] text-xs mt-10 mb-4">
                {post.category}
              </p>
            )}
            <h1 className="font-instrument text-white text-4xl md:text-6xl leading-[1.05] text-glow">
              {post.title}
            </h1>
            <p className="text-white/50 text-xs mt-6 uppercase tracking-widest">
              {post.author} · {new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(post.published_at))}
              {post.read_time ? ` · ${post.read_time}` : ''}
            </p>
            {post.image && (
              <img
                src={post.image}
                alt={`${post.title} cover`}
                className="w-full h-64 md:h-96 object-cover rounded-3xl mt-10"
              />
            )}
            <p className="text-white/80 text-base md:text-lg leading-relaxed mt-10">{post.excerpt}</p>
            <div className="mt-8 text-white/75 text-sm md:text-base leading-relaxed space-y-4">
              {toParagraphs(post.content).map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
            {post.project && (
              <p className="text-ocean-light/80 text-xs uppercase tracking-widest mt-10">
                Project: {post.project}
              </p>
            )}
            <div className="mt-12 pt-8 border-t border-white/10 text-white/50 text-sm">
              Interested in results like these?{' '}
              <Link to="/contact" className="text-white hover:text-ocean-light transition-colors">
                Get in touch
              </Link>{' '}
              or book a consultation with {site.founder}.
            </div>
          </>
        )}
      </div>
    </article>
  )
}

export default JournalArticle
