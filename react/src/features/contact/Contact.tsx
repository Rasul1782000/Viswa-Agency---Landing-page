import React, { useState } from 'react'
import { ApiError, api } from '../../api/client'
import PageHeader from '../../components/PageHeader'
import { ApiMessage } from '../../components/ui/ApiMessage'
import { SelectField, TextAreaField, TextField } from '../../components/ui/FormField'
import Button from '../../components/Button'
import { budgetRanges, site } from '../../constants/site'

interface ContactForm {
  name: string
  email: string
  phone: string
  company: string
  budget: string
  message: string
}

const emptyForm: ContactForm = {
  name: '',
  email: '',
  phone: '',
  company: '',
  budget: '',
  message: '',
}

const Contact: React.FC = () => {
  const [form, setForm] = useState<ContactForm>(emptyForm)
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({})

  const setField = <K extends keyof ContactForm>(key: K, value: ContactForm[K]) => {
    setForm((current) => ({ ...current, [key]: value }))
  }

  const resetForm = () => {
    setForm(emptyForm)
    setFormError(null)
    setFieldErrors({})
    setSubmitted(false)
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitting(true)
    setFormError(null)
    setFieldErrors({})

    try {
      await api.submitContact({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim() || undefined,
        company: form.company.trim() || undefined,
        budget: form.budget || undefined,
        message: form.message.trim(),
      })
      setSubmitted(true)
      setForm(emptyForm)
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
    <>
      <PageHeader
        eyebrow="Contact"
        title="Tell us what matters to your business"
        description="We learn before we recommend. Share a little about your goals and we’ll get back to you within one business day."
      />

      <section className="py-20 md:py-28 px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-5 gap-10 lg:gap-14 items-start">
          {/* Contact details */}
          <div className="lg:col-span-2 space-y-6">
            {[
              { label: 'Email', value: site.email },
              { label: 'Phone', value: site.phone },
              { label: 'Office', value: site.address },
            ].map((item) => (
              <div key={item.label} className="liquid-glass rounded-2xl p-6">
                <p className="text-ocean-light uppercase tracking-[0.25em] text-xs">{item.label}</p>
                <p className="text-white text-sm md:text-base mt-2">{item.value}</p>
              </div>
            ))}
            <div className="rounded-2xl p-6">
              <p className="font-instrument text-white text-xl md:text-2xl leading-snug">
                &quot;{site.tagline}&quot;
              </p>
              <p className="text-white/70 text-sm mt-3">{site.founder} — Founder</p>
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
                  type="button"
                  onClick={resetForm}
                  className="mt-8 text-white/70 hover:text-white text-sm tracking-wide transition-colors"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid gap-5" noValidate>
                {formError && <ApiMessage message={formError} />}

                <div className="grid sm:grid-cols-2 gap-5">
                  <TextField
                    id="name"
                    label="Name"
                    required
                    placeholder="Your full name"
                    value={form.name}
                    onChange={(e) => setField('name', e.target.value)}
                    error={errorFor('name')}
                  />
                  <TextField
                    id="email"
                    label="Email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={(e) => setField('email', e.target.value)}
                    error={errorFor('email')}
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <TextField
                    id="company"
                    label="Company"
                    placeholder="Your business or brand"
                    value={form.company}
                    onChange={(e) => setField('company', e.target.value)}
                    error={errorFor('company')}
                  />
                  <TextField
                    id="phone"
                    label="Phone (optional)"
                    type="tel"
                    placeholder="+91 74180 23787"
                    value={form.phone}
                    onChange={(e) => setField('phone', e.target.value)}
                    error={errorFor('phone')}
                  />
                </div>

                <SelectField
                  id="budget"
                  label="Monthly budget range (optional)"
                  value={form.budget}
                  onChange={(e) => setField('budget', e.target.value)}
                  error={errorFor('budget')}
                >
                  <option value="" className="bg-black">Select a range</option>
                  {budgetRanges.map((range) => (
                    <option key={range} value={range} className="bg-black">
                      {range}
                    </option>
                  ))}
                </SelectField>

                <TextAreaField
                  id="message"
                  label="Message"
                  rows={5}
                  required
                  placeholder="What are you trying to achieve?"
                  value={form.message}
                  onChange={(e) => setField('message', e.target.value)}
                  error={errorFor('message')}
                />

                <Button type="submit" loading={submitting} className="mt-2 w-full sm:w-auto">
                  Send enquiry
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact
