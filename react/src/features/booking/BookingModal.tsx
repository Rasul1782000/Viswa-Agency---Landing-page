import React, { useEffect, useState } from 'react'
import { ApiError, api } from '../../api/client'
import Button from '../../components/Button'
import { ApiMessage } from '../../components/ui/ApiMessage'
import { TextAreaField, TextField } from '../../components/ui/FormField'
import { consultationFocus, site } from '../../constants/site'

interface BookingModalProps {
  open: boolean
  onClose: () => void
}

interface BookingForm {
  name: string
  company: string
  email: string
  phone: string
  preferred_date: string
  message: string
}

const emptyForm: BookingForm = {
  name: '',
  company: '',
  email: '',
  phone: '',
  preferred_date: '',
  message: '',
}

const BookingModal: React.FC<BookingModalProps> = ({ open, onClose }) => {
  const [submitted, setSubmitted] = useState(false)
  const [selectedFocus, setSelectedFocus] = useState<string[]>([])
  const [form, setForm] = useState<BookingForm>(emptyForm)
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({})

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
      setForm(emptyForm)
      setFormError(null)
      setFieldErrors({})
    }
  }, [open])

  if (!open) return null

  const setField = <K extends keyof BookingForm>(key: K, value: BookingForm[K]) => {
    setForm((current) => ({ ...current, [key]: value }))
  }

  const toggleFocus = (item: string) => {
    setSelectedFocus((prev) =>
      prev.includes(item) ? prev.filter((focus) => focus !== item) : [...prev, item],
    )
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitting(true)
    setFormError(null)
    setFieldErrors({})

    try {
      await api.submitConsultation({
        name: form.name.trim(),
        company: form.company.trim() || undefined,
        email: form.email.trim(),
        phone: form.phone.trim() || undefined,
        preferred_date: form.preferred_date || undefined,
        focus_areas: selectedFocus,
        message: form.message.trim() || undefined,
      })
      setSubmitted(true)
    } catch (error) {
      if (error instanceof ApiError) {
        setFormError(error.message)
        setFieldErrors(error.errors)
      } else {
        setFormError('Something went wrong. Please try again.')
      }
    } finally {
      setSubmitting(false)
    }
  }

  const errorFor = (field: string) => fieldErrors[field]?.[0]

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-charcoal border border-white/10 rounded-3xl p-8 md:p-10 shadow-2xl scrollbar-hide">
        {/* Close */}
        <button
          type="button"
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
            <p className="text-white/50 text-xs mt-6">For urgent enquiries: {site.phone}</p>
            <button
              type="button"
              onClick={onClose}
              className="mt-8 text-white/70 hover:text-white text-sm tracking-wide transition-colors"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid gap-5" noValidate>
            <div>
              <h3 className="font-instrument text-white text-2xl md:text-3xl">Book a consultation</h3>
              <p className="text-white/60 text-sm mt-2">
                Free 30-minute call. We learn what matters to you before recommending anything.
              </p>
            </div>

            {formError && <ApiMessage message={formError} />}

            <div className="grid sm:grid-cols-2 gap-4">
              <TextField
                id="bm-name"
                label="Name"
                required
                placeholder="Your full name"
                value={form.name}
                onChange={(e) => setField('name', e.target.value)}
                error={errorFor('name')}
              />
              <TextField
                id="bm-company"
                label="Company"
                placeholder="Your business or brand"
                value={form.company}
                onChange={(e) => setField('company', e.target.value)}
                error={errorFor('company')}
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <TextField
                id="bm-email"
                label="Work email"
                type="email"
                required
                placeholder="you@company.com"
                value={form.email}
                onChange={(e) => setField('email', e.target.value)}
                error={errorFor('email')}
              />
              <TextField
                id="bm-phone"
                label="Phone number"
                type="tel"
                required
                pattern="[0-9+()\-\s]{7,15}"
                placeholder="+91 74180 23787"
                value={form.phone}
                onChange={(e) => setField('phone', e.target.value)}
                error={errorFor('phone')}
              />
            </div>

            <TextField
              id="bm-date"
              label="Preferred date"
              type="date"
              required
              value={form.preferred_date}
              onChange={(e) => setField('preferred_date', e.target.value)}
              error={errorFor('preferred_date')}
            />

            <div className="flex flex-col gap-3">
              <span className="text-white/70 text-xs uppercase tracking-[0.2em]">
                What should we focus on?
              </span>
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

            <TextAreaField
              id="bm-message"
              label="Message"
              rows={3}
              placeholder="Tell us about your goals..."
              value={form.message}
              onChange={(e) => setField('message', e.target.value)}
              error={errorFor('message')}
            />

            <Button type="submit" loading={submitting} className="w-full">
              Request consultation
            </Button>
            <p className="text-white/40 text-xs text-center">
              We&apos;ll confirm by email and call: {site.phone}
            </p>
          </form>
        )}
      </div>
    </div>
  )
}

export default BookingModal
