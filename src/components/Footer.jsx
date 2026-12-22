import { Mail, MapPin } from 'lucide-react'
import { InstagramIcon, WhatsAppIcon } from './SocialIcons'
import BrandLogo from './BrandLogo'
import { buildWhatsAppUrl, siteConfig } from '../config/site'
import { navLinks } from '../data/content'

export default function Footer({ onOpenLegal, onSelectService }) {
  const waHref = buildWhatsAppUrl(
    'Hello Dynamic Media, I would like to know more about your services.'
  )

  return (
    <footer className="bg-[#0B1F3A] text-white">
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-white/15 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <a href="#home" aria-label="Dynamic Media Home">
              <BrandLogo variant="footer" />
            </a>
            <p className="mt-4 font-display text-sm font-semibold text-[#FFD43B]">
              {siteConfig.tagline}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-300">
              Independently operated digital marketing service in Chennai
              helping small and local businesses build a creative, trustworthy
              and affordable online presence.
            </p>

            <div className="mt-6 flex items-center gap-3">
              {siteConfig.instagramUrl ? (
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Dynamic Media on Instagram"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white transition-all hover:border-[#FFD43B] hover:bg-[#FFD43B] hover:text-[#0B1F3A]"
                >
                  <InstagramIcon className="h-5 w-5" />
                </a>
              ) : (
                <a
                  href="#contact"
                  aria-label="Instagram contact details"
                  title={`Instagram: ${siteConfig.instagramDisplay}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white transition-all hover:border-[#FFD43B] hover:bg-[#FFD43B] hover:text-[#0B1F3A]"
                >
                  <InstagramIcon className="h-5 w-5" />
                </a>
              )}

              <a
                href={waHref || '#contact'}
                {...(waHref ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                aria-label="Dynamic Media on WhatsApp"
                title={`WhatsApp: ${siteConfig.whatsappDisplay}`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white transition-all hover:border-[#FFD43B] hover:bg-[#FFD43B] hover:text-[#0B1F3A]"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold tracking-wider text-[#FFD43B] uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-300 transition-colors hover:text-[#FFD43B]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold tracking-wider text-[#FFD43B] uppercase">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {[
                { label: 'Instagram Management', option: 'Instagram Management' },
                {
                  label: 'Google Business Profile Setup',
                  option: 'Google Business Profile Setup',
                },
                { label: 'Social Media Poster Design', option: 'Poster Designing' },
                {
                  label: 'Custom Marketing Package',
                  option: 'Custom Marketing Package',
                },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => onSelectService?.(item.option)}
                    className="cursor-pointer text-left text-sm text-slate-300 transition-colors hover:text-[#FFD43B]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold tracking-wider text-[#FFD43B] uppercase">
              Contact Info
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD43B]" aria-hidden="true" />
                <span>WhatsApp: {siteConfig.whatsappDisplay}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD43B]" aria-hidden="true" />
                <span>Email: {siteConfig.emailDisplay}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <InstagramIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD43B]" aria-hidden="true" />
                <span>Instagram: {siteConfig.instagramDisplay}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD43B]" aria-hidden="true" />
                <span>{siteConfig.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-slate-300/80 sm:flex-row">
          <p>
            Copyright © {siteConfig.copyrightYear} {siteConfig.companyName}. All
            Rights Reserved.
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenLegal?.('privacy')}
              className="cursor-pointer transition-colors hover:text-[#FFD43B]"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal?.('terms')}
              className="cursor-pointer transition-colors hover:text-[#FFD43B]"
            >
              Terms and Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
