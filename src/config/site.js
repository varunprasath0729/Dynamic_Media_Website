/**
 * Dynamic Media — Editable Site Configuration
 *
 * Update the placeholder values below with your live contact details.
 * Leave `whatsappNumber` empty (or keep non-digits) until you add your real
 * WhatsApp number in international format without "+" (e.g., "919876543210").
 */

export const siteConfig = {
  companyName: 'Dynamic Media',
  tagline: 'Your Business. Our Creativity. Digital Growth.',
  location: 'Chennai, Tamil Nadu, India',
  shortLocation: 'Chennai, India',
  copyrightYear: 2026,

  // Replace these placeholders with your actual details:
  founderName: '[Your Name]',
  founderRole: 'Founder & Digital Marketing Specialist',
  whatsappDisplay: '[Your Number]',
  whatsappNumber: '', // Example: '919876543210' (digits only, with country code)
  emailDisplay: '[Your Email]',
  emailAddress: '', // Example: 'hello@dynamicmedia.in'
  instagramDisplay: '[Your Instagram Link]',
  instagramUrl: '', // Example: 'https://instagram.com/dynamicmedia'
}

export function isWhatsAppConfigured() {
  const digits = siteConfig.whatsappNumber.replace(/\D/g, '')
  return digits.length >= 10
}

export function buildWhatsAppUrl(message) {
  const digits = siteConfig.whatsappNumber.replace(/\D/g, '')
  if (digits.length < 10) return null
  const encoded = encodeURIComponent(message)
  return `https://wa.me/${digits}?text=${encoded}`
}
