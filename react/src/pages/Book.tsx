import React, { useState } from 'react'
import PageHeader from '../components/PageHeader'
import BookingModal from '../components/BookingModal'
import Button from '../components/Button'

const consultationFocus = [
  'Growth strategy',
  'Search engine optimization',
  'Paid media / ads',
  'Social media marketing',
  'Content marketing',
  'Email & lifecycle',
  'Web design & conversion',
]

const Book: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <>
      <PageHeader
        eyebrow="Book a Consultation"
        title="Your growth begins with a focused strategy consultation"
        description="A free 30-minute consultation to understand your goals and decide together what serves you best — no obligation, no pitch pressure."
      />

      <section className="py-20 md:py-28 px-6">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          {/* What we'll cover */}
          <div className="space-y-6">
            <div className="liquid-glass rounded-3xl p-8 md:p-10">
              <p className="text-ocean-light uppercase tracking-[0.25em] text-xs">What we&apos;ll cover</p>
              <ul className="mt-6 space-y-3">
                {consultationFocus.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-white/70 text-sm">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-ocean-light shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl p-8 md:p-10">
              <p className="font-instrument text-white text-xl md:text-2xl leading-snug">
                &quot;We take time to learn what matters to you before deciding what serves you best.&quot;
              </p>
              <p className="text-white/70 text-sm mt-4">Kasi Viswanath — Founder</p>
            </div>
          </div>

          {/* CTA to open modal */}
          <div className="liquid-glass rounded-3xl p-8 md:p-10 text-center lg:sticky lg:top-28">
            <p className="text-ocean-light uppercase tracking-[0.25em] text-xs">Ready when you are</p>
            <h2 className="font-instrument text-white text-3xl md:text-4xl leading-tight mt-3">
              Book your free 30-minute consultation
            </h2>
            <p className="text-white/60 text-sm mt-4 leading-relaxed">
              Share your name, contact details, and a preferred date. We&apos;ll confirm quickly by
              email and phone — and come prepared with ideas for your business.
            </p>
            <Button className="mt-8 w-full" onClick={() => setModalOpen(true)}>
              Open booking form
            </Button>
            <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 gap-4 text-left">
              <div>
                <p className="text-white/45 text-xs uppercase tracking-widest">Phone</p>
                <p className="text-white text-sm mt-1">+91 74180 23787</p>
              </div>
              <div>
                <p className="text-white/45 text-xs uppercase tracking-widest">Email</p>
                <p className="text-white text-sm mt-1">hello@viswaagency.com</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BookingModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  )
}

export default Book