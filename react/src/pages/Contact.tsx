import React, { useState } from 'react'
import PageHeader from '../components/PageHeader'

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false)

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Tell us what matters to your business"
        description="We learn before we recommend. Share a little about your goals and we\u2019ll get back to you within one business day."
      />

      <section className="py-20 md:py-28 px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-5 gap-10 lg:gap-14 items-start">
          {/* Contact details */}
          <div className="lg:col-span-2 space-y-6">
            {[
              { label: 'Email', value: 'hello@viswaagency.com' },
              { label: 'Phone', value: '+91 74180 23787' },
              { label: 'Office', value: 'Vasantham Complex, Salai St, near Raj Plastic, Ramanathapuram, Tamil Nadu 623501, India' },
            ].map((item) => (
              <div key={item.label} className="liquid-glass rounded-2xl p-6">
                <p className="text-ocean-light uppercase tracking-[0.25em] text-xs">{item.label}</p>
                <p className="text-white text-sm md:text-base mt-2">{item.value}</p>
              </div>
            ))}
            <div className="rounded-2xl p-6">
              <p className="font-instrument text-white text-xl md:text-2xl leading-snug">
                &quot;No waste, no excess — just marketing that delivers real ROI.&quot;
              </p>
              <p className="text-white/70 text-sm mt-3">Kasi Viswanath — Founder</p>
            </div>
          </div>

          {/* Enquiry form */}
          <div className="lg:col-span-3 liquid-glass rounded-3xl p-8 md:p-10">
            {submitted ? (
              <div className="text-center py-16">
                <p className="font-instrument text-white text-3xl md:text-4xl">Thank you.</p>
                <p className="text-white/70 text-sm md:text-base mt-4 max-w-md mx-auto">
                  We&apos;ve received your enquiry and will be in touch within one business day.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-8 text-white/70 hover:text-white text-sm tracking-wide transition-colors"
                >
                  Send another message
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
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="text-white/70 text-xs uppercase tracking-[0.2em]">Name</label>
                    <input
                      id="name"
                      type="text"
                      required
                      placeholder="Your full name"
                      className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:border-ocean-light transition-colors"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-white/70 text-xs uppercase tracking-[0.2em]">Email</label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="you@company.com"
                      className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:border-ocean-light transition-colors"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="company" className="text-white/70 text-xs uppercase tracking-[0.2em]">Company</label>
                  <input
                    id="company"
                    type="text"
                    placeholder="Your business or brand"
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:border-ocean-light transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="budget" className="text-white/70 text-xs uppercase tracking-[0.2em]">Monthly budget range</label>
                  <select
                    id="budget"
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-ocean-light transition-colors"
                    defaultValue=""
                  >
                    <option value="" disabled className="bg-black">Select a range</option>
                    <option className="bg-black">Under &pound;1,000 / month</option>
                    <option className="bg-black">&pound;1,000 - &pound;5,000 / month</option>
                    <option className="bg-black">&pound;5,000 - &pound;15,000 / month</option>
                    <option className="bg-black">&pound;15,000+ / month</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-white/70 text-xs uppercase tracking-[0.2em]">Message</label>
                  <textarea
                    id="message"
                    rows={5}
                    required
                    placeholder="What are you trying to achieve?"
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:border-ocean-light transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="mt-2 px-8 py-3.5 rounded-full font-medium text-sm tracking-wide transition-all duration-300 font-inter bg-white text-black hover:bg-white/90 button-glow w-full sm:w-auto"
                >
                  Send enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact