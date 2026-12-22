import { useState } from 'react'
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Send,
} from 'lucide-react'
import { InstagramIcon, WhatsAppIcon } from './SocialIcons'
import Reveal from './Reveal'
import {
  buildWhatsAppUrl,
  isWhatsAppConfigured,
  siteConfig,
} from '../config/site'
import { serviceDropdownOptions } from '../data/content'

const initialForm = {
  fullName: '',
  businessName: '',
  businessCategory: '',
  phone: '',
  email: '',
  service: serviceDropdownOptions[0],
  budget: '',
  message: '',
}

function formatWhatsAppMessage(values) {
  return [
    `Hello Dynamic Media,`,
    `I would like to request a free business check-up.`,
    ``,
    `Full Name: ${values.fullName.trim()}`,
    `Business Name: ${values.businessName.trim()}`,
    `Business Category: ${values.businessCategory.trim()}`,
    `Phone Number: ${values.phone.trim()}`,
    `Email Address: ${values.email.trim()}`,
    `Service Required: ${values.service}`,
    `Estimated Budget: ${values.budget.trim() || 'Not specified'}`,
    `Message: ${values.message.trim()}`,
  ].join('\n')
}

export default function Contact({ selectedService, onServiceChange }) {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [preparedEnquiry, setPreparedEnquiry] = useState(null)
  const [copied, setCopied] = useState(false)

  const currentService =
    selectedService && serviceDropdownOptions.includes(selectedService)
      ? selectedService
      : form.service

  const whatsappReady = isWhatsAppConfigured()

  const validate = (values) => {
    const next = {}
    if (!values.fullName.trim()) {
      next.fullName = 'Please enter your full name.'
    }
    if (!values.businessName.trim()) {
      next.businessName = 'Please enter your business name.'
    }
    if (!values.businessCategory.trim()) {
      next.businessCategory = 'Please enter your business category.'
    }
    const phoneDigits = values.phone.replace(/\D/g, '')
    if (!values.phone.trim()) {
      next.phone = 'Please enter your phone number.'
    } else if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      next.phone = 'Please enter a valid 10 to 15 digit phone number.'
    }
    if (!values.email.trim()) {
      next.email = 'Please enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.'
    }
    if (!values.service) {
      next.service = 'Please select a service.'
    }
    if (!values.message.trim()) {
      next.message = 'Please share a brief message about your business.'
    }
    return next
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    if (name === 'service') {
      onServiceChange?.(value)
    }
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
    if (preparedEnquiry) {
      setPreparedEnquiry(null)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const submission = { ...form, service: currentService }
    const nextErrors = validate(submission)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      const firstKey = Object.keys(nextErrors)[0]
      document.getElementById(`contact-${firstKey}`)?.focus()
      return
    }

    const messageText = formatWhatsAppMessage(submission)
    const waUrl = buildWhatsAppUrl(messageText)

    setPreparedEnquiry({
      messageText,
      waUrl,
      launched: Boolean(waUrl),
    })
    setCopied(false)

    if (waUrl) {
      window.open(waUrl, '_blank', 'noopener,noreferrer')
    }
  }

  const handleCopyMessage = async () => {
    if (!preparedEnquiry?.messageText) return
    try {
      await navigator.clipboard.writeText(preparedEnquiry.messageText)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  const inputBase =
    'w-full rounded-2xl border bg-[#F4F7FC]/70 px-4 py-3 text-sm text-[#0B1F3A] placeholder:text-[#94A3B8] transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-none sm:text-[0.95rem]'

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-gradient-to-b from-[#F4F7FC] via-[#FFFFFF] to-[#F4F7FC] py-20 sm:py-24 lg:py-28"
    >
      <div
        className="animate-aurora-1 pointer-events-none absolute -left-24 bottom-12 h-80 w-80 rounded-full bg-[#2563EB]/12 blur-[110px]"
        aria-hidden="true"
      />
      <div
        className="animate-aurora-2 pointer-events-none absolute -right-20 top-10 h-80 w-80 rounded-full bg-[#FFD43B]/18 blur-[110px]"
        aria-hidden="true"
      />
      <div
        className="bg-light-grid mask-radial-fade pointer-events-none absolute inset-0 opacity-65"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-[#F5B93B]/50 bg-[#FEF9E7] px-4 py-1.5 text-xs font-bold tracking-wider text-[#92400E] uppercase">
            Contact Us
          </span>
          <h2 className="mt-5 font-display text-3xl font-extrabold text-[#0B1F3A] sm:text-4xl lg:text-[2.75rem]">
            Let&apos;s Grow Your{' '}
            <span className="text-gradient-brand">Business Together</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">
            Ready to improve your online presence? Get in touch for a free
            initial business check-up.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Contact Information Column */}
          <Reveal className="lg:col-span-5">
            <div className="agency-card rounded-[2rem] p-7 sm:p-9">
              <h3 className="font-display text-2xl font-extrabold text-[#0B1F3A]">
                Direct Contact
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#475569] sm:text-[0.95rem]">
                Reach out directly on WhatsApp, email, or Instagram. Share a few
                details about your business and I will get back with practical
                next steps.
              </p>

              <ul className="mt-7 space-y-4">
                <li className="flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-[#F4F7FC] p-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFD43B] text-[#0B1F3A] shadow-sm">
                    <WhatsAppIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold tracking-wider text-[#64748B] uppercase">
                      WhatsApp
                    </p>
                    {whatsappReady ? (
                      <a
                        href={buildWhatsAppUrl('Hello Dynamic Media, I would like to enquire about your digital marketing services.')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 block truncate text-sm font-bold text-[#2563EB] hover:underline"
                      >
                        {siteConfig.whatsappDisplay}
                      </a>
                    ) : (
                      <p className="mt-0.5 text-sm font-bold text-[#0B1F3A]">
                        {siteConfig.whatsappDisplay}
                      </p>
                    )}
                  </div>
                </li>

                <li className="flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-[#F4F7FC] p-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#0EA5E9] text-white shadow-sm">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold tracking-wider text-[#64748B] uppercase">
                      Email
                    </p>
                    {siteConfig.emailAddress ? (
                      <a
                        href={`mailto:${siteConfig.emailAddress}`}
                        className="mt-0.5 block truncate text-sm font-bold text-[#2563EB] hover:underline"
                      >
                        {siteConfig.emailDisplay}
                      </a>
                    ) : (
                      <p className="mt-0.5 text-sm font-bold text-[#0B1F3A]">
                        {siteConfig.emailDisplay}
                      </p>
                    )}
                  </div>
                </li>

                <li className="flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-[#F4F7FC] p-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0B1F3A] text-white shadow-sm">
                    <InstagramIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold tracking-wider text-[#64748B] uppercase">
                      Instagram
                    </p>
                    {siteConfig.instagramUrl ? (
                      <a
                        href={siteConfig.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 block truncate text-sm font-bold text-[#2563EB] hover:underline"
                      >
                        {siteConfig.instagramDisplay}
                      </a>
                    ) : (
                      <p className="mt-0.5 text-sm font-bold text-[#0B1F3A]">
                        {siteConfig.instagramDisplay}
                      </p>
                    )}
                  </div>
                </li>

                <li className="flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-[#F4F7FC] p-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB] shadow-sm">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold tracking-wider text-[#64748B] uppercase">
                      Location
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-[#0B1F3A]">
                      {siteConfig.location}
                    </p>
                  </div>
                </li>
              </ul>

              <div className="mt-6 rounded-2xl border border-blue-100 bg-[#EFF6FF] p-4 text-xs leading-relaxed text-[#1E3A8A]">
                <span className="font-bold">How form submission works:</span>{' '}
                Your enquiry is formatted into a pre-filled WhatsApp message on
                your device so you can review and send it directly.
              </div>
            </div>
          </Reveal>

          {/* Contact Form Column */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="agency-card-featured rounded-[2rem] p-7 sm:p-9"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-fullName"
                    className="mb-1.5 block text-sm font-semibold text-[#0B1F3A]"
                  >
                    Full Name <span className="text-[#2563EB]">*</span>
                  </label>
                  <input
                    id="contact-fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="e.g. Karthik Sundaram"
                    aria-invalid={Boolean(errors.fullName)}
                    className={`${inputBase} ${
                      errors.fullName ? 'border-red-500' : 'border-slate-200'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-businessName"
                    className="mb-1.5 block text-sm font-semibold text-[#0B1F3A]"
                  >
                    Business Name <span className="text-[#2563EB]">*</span>
                  </label>
                  <input
                    id="contact-businessName"
                    name="businessName"
                    type="text"
                    value={form.businessName}
                    onChange={handleChange}
                    placeholder="e.g. Filter & Crumb Café"
                    aria-invalid={Boolean(errors.businessName)}
                    className={`${inputBase} ${
                      errors.businessName ? 'border-red-500' : 'border-slate-200'
                    }`}
                  />
                  {errors.businessName && (
                    <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
                      {errors.businessName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-businessCategory"
                    className="mb-1.5 block text-sm font-semibold text-[#0B1F3A]"
                  >
                    Business Category <span className="text-[#2563EB]">*</span>
                  </label>
                  <input
                    id="contact-businessCategory"
                    name="businessCategory"
                    type="text"
                    value={form.businessCategory}
                    onChange={handleChange}
                    placeholder="e.g. Café, Salon, Clinic, Boutique"
                    aria-invalid={Boolean(errors.businessCategory)}
                    className={`${inputBase} ${
                      errors.businessCategory ? 'border-red-500' : 'border-slate-200'
                    }`}
                  />
                  {errors.businessCategory && (
                    <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
                      {errors.businessCategory}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="mb-1.5 block text-sm font-semibold text-[#0B1F3A]"
                  >
                    Phone Number <span className="text-[#2563EB]">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="e.g. +91 98765 43210"
                    aria-invalid={Boolean(errors.phone)}
                    className={`${inputBase} ${
                      errors.phone ? 'border-red-500' : 'border-slate-200'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-sm font-semibold text-[#0B1F3A]"
                  >
                    Email Address <span className="text-[#2563EB]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`${inputBase} ${
                      errors.email ? 'border-red-500' : 'border-slate-200'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="mb-1.5 block text-sm font-semibold text-[#0B1F3A]"
                  >
                    Service Required <span className="text-[#2563EB]">*</span>
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    value={currentService}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.service)}
                    className={`${inputBase} cursor-pointer border-slate-200`}
                  >
                    {serviceDropdownOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-budget"
                    className="mb-1.5 block text-sm font-semibold text-[#0B1F3A]"
                  >
                    Estimated Budget{' '}
                    <span className="font-normal text-[#64748B]">(optional)</span>
                  </label>
                  <input
                    id="contact-budget"
                    name="budget"
                    type="text"
                    value={form.budget}
                    onChange={handleChange}
                    placeholder="e.g. ₹3,000/month or ₹1,000 one-time"
                    className={`${inputBase} border-slate-200`}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-sm font-semibold text-[#0B1F3A]"
                  >
                    Message <span className="text-[#2563EB]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your business goals, current Instagram or Google page, or what you'd like help with..."
                    aria-invalid={Boolean(errors.message)}
                    className={`${inputBase} resize-y ${
                      errors.message ? 'border-red-500' : 'border-slate-200'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="btn-primary mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-7 py-4 text-base font-bold"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                Get My Free Check-up
              </button>

              {preparedEnquiry && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-6 rounded-2xl border border-blue-200 bg-[#F4F7FC] p-5"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]"
                      aria-hidden="true"
                    />
                    <div className="flex-1">
                      {preparedEnquiry.launched ? (
                        <>
                          <p className="font-display text-base font-bold text-[#0B1F3A]">
                            WhatsApp opened with your enquiry
                          </p>
                          <p className="mt-1 text-sm text-[#475569]">
                            Please press <strong>Send</strong> inside WhatsApp to
                            complete your enquiry — nothing has been stored on a
                            server.
                          </p>
                        </>
                      ) : (
                        <>
                          <p className="font-display text-base font-bold text-[#0B1F3A]">
                            Enquiry message ready — not yet sent
                          </p>
                          <p className="mt-1 text-sm text-[#475569]">
                            A live WhatsApp number has not been configured yet in{' '}
                            <code className="rounded bg-blue-100 px-1.5 py-0.5 text-xs font-semibold text-[#1E3A8A]">
                              src/config/site.js
                            </code>
                            . Copy your formatted message below, or add your
                            number to launch WhatsApp directly.
                          </p>
                        </>
                      )}

                      <pre className="mt-3 max-h-48 overflow-auto whitespace-pre-wrap rounded-xl border border-slate-200 bg-white p-3 font-sans text-xs leading-relaxed text-[#0B1F3A]">
                        {preparedEnquiry.messageText}
                      </pre>

                      <div className="mt-3.5 flex flex-wrap gap-2.5">
                        {preparedEnquiry.waUrl && (
                          <a
                            href={preparedEnquiry.waUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-gold inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold"
                          >
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            Open WhatsApp Again
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={handleCopyMessage}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-[#0B1F3A] hover:border-[#2563EB]/40 hover:text-[#2563EB]"
                        >
                          {copied ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              Copy Message
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
