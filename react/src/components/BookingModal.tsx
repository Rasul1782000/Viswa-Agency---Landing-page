import React, { useEffect, useState } from 'react'

interface BookingModalProps {
  open: boolean
  onClose: () => void
}

const consultationFocus = [
  'Growth strategy',
  'Search engine optimization',
  'Paid media / ads',
  'Social media marketing',
  'Content marketing',
  'Email & lifecycle',
  'Web design & conversion',
]

const BookingModal: React.FC<BookingModalProps> = ({ open, onClose }) => {
  const [submitted, setSubmitted] = useState(false)
  const [selectedFocus, setSelectedFocus] = useState<string[]>([])

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = 'unset'
      window.removeEventListener('keydown', handleKey)
    }
  }, [open, onClose])

  useEffect(() => {
    if (open) {
      setSubmitted(false)
      setSelectedFocus([])
    }
  }, [open])

  if (!open) return null

  const toggleFocus = (item: string) => {
    setSelectedFocus((prev) =>
      prev.includes(item) ? prev.filter((f) => f !== item) : [...prev, item]
    )
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-charcoal border border-white/10 rounded-3xl p-8 md:p-10 shadow-2xl scrollbar-hide">
        {/* Close */}
        <button
          onClick={onClose}
          aria-label="Close booking form"
          className="absolute top-5 right-5 w-9 h-9 flex items-center justify-center rounded-full border border-white/15 text-white/70 hover:text-white hover:border-white/40 transition-colors"
        >
          &times;
        </button>

        {submitted ? (
          <div className="text-center py-14">
            <p className="font-instrument text-white text-3xl md:text-4xl">You&apos;re booked in.</p>
            <p className="text-white/70 text-sm md:text-base mt-4 max-w-sm mx-auto">
              Thank you. We&apos;ll confirm your consultation time by email and phone shortly.
            </p>
            <p className="text-white/50 text-xs mt-6">For urgent enquiries: +91 74180 23787</p>
            <button
              onClick={onClose}
              className="mt-8 text-white/70 hover:text-white text-sm tracking-wide transition-colors"
            >
              Close
            </button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              setSubmitted(true)
            }}
            className="grid gap-5"
          >
            <div>
              <h3 className="font-instrument text-white text-2xl md:text-3xl">Book a consultation</h3>
              <p className="text-white/60 text-sm mt-2">
                Free 30-minute call. We learn what matters to you before recommending anything.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label htmlFor="bm-name" className="text-white/70 text-xs uppercase tracking-[0.2em]">Name</label>
                <input
                  id="bm-name"
                  type="text"
                  required
                  placeholder="Your full name"
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:border-ocean-light transition-colors"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="bm-company" className="text-white/70 text-xs uppercase tracking-[0.2em]">Company</label>
                <input
                  id="bm-company"
                  type="text"
                  placeholder="Your business or brand"
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:border-ocean-light transition-colors"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label htmlFor="bm-email" className="text-white/70 text-xs uppercase tracking-[0.2em]">Work email</label>
                <input
                  id="bm-email"
                  type="email"
                  required
                  placeholder="you@company.com"
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:border-ocean-light transition-colors"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="bm-phone" className="text-white/70 text-xs uppercase tracking-[0.2em]">Phone number</label>
                <input
                  id="bm-phone"
                  type="tel"
                  required
                  pattern="[0-9+()\-\s]{7,15}"
                  placeholder="+91 74180 23787"
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:border-ocean-light transition-colors"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="bm-date" className="text-white/70 text-xs uppercase tracking-[0.2em]">Preferred date</label>
              <input
                id="bm-date"
                type="date"
                required
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-ocean-light transition-colors"
              />
            </div>

            <div className="flex flex-col gap-3">
              <span className="text-white/70 text-xs uppercase tracking-[0.2em]">What should we focus on?</span>
              <div className="flex flex-wrap gap-2">
                {consultationFocus.map((item) => {
                  const active = selectedFocus.includes(item)
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => toggleFocus(item)}
                      className={`px-3 py-1.5 rounded-full text-xs border transition-colors ${
                        active
                          ? 'bg-ocean-mid border-ocean-light text-white'
                          : 'border-white/15 text-white/60 hover:border-white/40 hover:text-white'
                      }`}
                    >
                      {item}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="bm-message" className="text-white/70 text-xs uppercase tracking-[0.2em]">Message</label>
              <textarea
                id="bm-message"
                rows={3}
                placeholder="Tell us about your goals..."
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:border-ocean-light transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="mt-1 px-8 py-3.5 rounded-full font-medium text-sm tracking-wide transition-all duration-300 font-inter bg-white text-black hover:bg-white/90 button-glow w-full"
            >
              Request consultation
            </button>
            <p className="text-white/40 text-xs text-center">
              We&apos;ll confirm by email and call: +91 74180 23787
            </p>
          </form>
        )}
      </div>
    </div>
  )
}

export default BookingModal