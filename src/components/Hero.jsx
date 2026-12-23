import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Palette,
  Sparkles,
  TrendingUp,
} from 'lucide-react'
import dmMarkLight from '../assets/dm-logo-mark-light.png'
import { heroHighlights, targetCustomers } from '../data/content'
import { InstagramIcon } from './SocialIcons'

export default function Hero({ onFreeCheckup }) {
  const marqueeItems = [...targetCustomers, ...targetCustomers]

  return (
    <section id="home" className="relative overflow-hidden bg-[#FFFFFF]">
      {/* Signature Navy → Royal Blue → Purple hero band */}
      <div className="bg-hero-agency relative pb-24 pt-12 sm:pb-28 sm:pt-16 lg:pb-32 lg:pt-20">
        {/* Soft decorative sparks matching the reference */}
        <div
          className="pointer-events-none absolute -right-24 top-16 h-80 w-80 rounded-full bg-[#A855F7]/25 blur-[90px]"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy Column */}
            <div className="lg:col-span-6">
              <div className="hero-enter inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold tracking-wider text-[#FFD43B] uppercase backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Creative Digital Marketing Solutions
              </div>

              <h1 className="hero-enter hero-delay-1 mt-6 font-display text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-[3.65rem]">
                Help Customers{' '}
                <span className="text-[#FFD43B]">
                  Find Your Business Online.
                </span>
              </h1>

              <p className="hero-enter hero-delay-2 mt-6 max-w-xl text-base leading-relaxed text-slate-200/95 sm:text-lg">
                We help local businesses build a strong digital presence through
                creative social media content, effective online branding and
                Google Business Profile optimization — all at affordable prices.
              </p>

              {/* Dual CTAs */}
              <div className="hero-enter hero-delay-3 mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault()
                    onFreeCheckup?.()
                  }}
                  className="btn-gold inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-base font-bold"
                >
                  Get a Free Check-up
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#services"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-base font-semibold text-white backdrop-blur-md transition-all hover:border-[#FFD43B]/60 hover:bg-white/15"
                >
                  Explore Our Services
                </a>
              </div>

              {/* Brand Highlights */}
              <ul
                aria-label="Brand highlights"
                className="hero-enter hero-delay-4 mt-10 grid grid-cols-1 gap-3 border-t border-white/15 pt-6 sm:grid-cols-2"
              >
                {heroHighlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm font-medium text-white"
                  >
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FFD43B]/20 text-[#FFD43B]">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Calm Architectural DM Logo Showcase (no rolling rings) */}
            <div className="hero-enter hero-delay-2 relative flex items-center justify-center py-4 lg:col-span-6 lg:py-0">
              <div className="relative flex h-[21rem] w-[21rem] items-center justify-center sm:h-[26rem] sm:w-[26rem] lg:h-[29rem] lg:w-[29rem]">
                {/* Soft static concentric frames */}
                <div
                  className="pointer-events-none absolute inset-4 rounded-full border border-white/10"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-12 rounded-full border border-white/15 bg-white/[0.03]"
                  aria-hidden="true"
                />

                {/* Calm floating translucent card holding the DM monogram */}
                <div className="animate-float-calm relative flex h-48 w-48 items-center justify-center rounded-[2.5rem] border border-white/25 bg-white/10 p-9 shadow-[0_30px_70px_-15px_rgba(7,16,41,0.65),inset_0_1px_1px_rgba(255,255,255,0.3)] backdrop-blur-xl sm:h-56 sm:w-56 sm:p-10">
                  <img
                    src={dmMarkLight}
                    alt="Dynamic Media DM monogram logo"
                    className="h-full w-full object-contain drop-shadow-[0_10px_22px_rgba(255,212,59,0.28)]"
                    loading="eager"
                  />
                </div>

                {/* Clean floating capability pills */}
                <div className="glass-white animate-float-subtle absolute left-0 top-8 flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-xs font-semibold text-[#0B1536] sm:-left-4 sm:top-12">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#FCE7F3] text-[#DB2777]">
                    <InstagramIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="block leading-tight">Instagram</span>
                    <span className="text-[11px] font-normal text-[#64748B]">
                      Content Management
                    </span>
                  </div>
                </div>

                <div className="glass-white animate-float-subtle-delayed absolute right-0 top-14 flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-xs font-semibold text-[#0B1536] sm:-right-4 sm:top-16">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#E0F2FE] text-[#0284C7]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="block leading-tight">Google Maps</span>
                    <span className="text-[11px] font-normal text-[#64748B]">
                      Profile Setup
                    </span>
                  </div>
                </div>

                <div className="glass-white animate-float-subtle-delayed absolute bottom-8 left-2 flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-xs font-semibold text-[#0B1536] sm:bottom-10 sm:-left-2">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#E9D5FF] text-[#7E22CE]">
                    <Palette className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="block leading-tight">Brand Design</span>
                    <span className="text-[11px] font-normal text-[#64748B]">
                      Posters &amp; Reels
                    </span>
                  </div>
                </div>

                <div className="glass-white animate-float-subtle absolute bottom-10 right-0 flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold text-[#0B1536] sm:bottom-12 sm:-right-2">
                  <TrendingUp className="h-3.5 w-3.5 text-[#15803D]" aria-hidden="true" />
                  Local Business Focus
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Crisp sweeping white wave divider matching the reference mockup */}
        <svg
          viewBox="0 0 1440 90"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="pointer-events-none absolute bottom-0 left-0 h-12 w-full sm:h-16 lg:h-20"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 44C220 92 480 4 760 40C1040 76 1260 66 1440 24V90H0V44Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>

      {/* Smooth Infinite Target Industries Marquee on crisp white */}
      <div className="marquee-wrapper relative overflow-hidden border-b border-slate-100 bg-[#FFFFFF] py-5">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#FFFFFF] to-transparent sm:w-28"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#FFFFFF] to-transparent sm:w-28"
          aria-hidden="true"
        />
        <div className="animate-marquee items-center gap-4">
          {marqueeItems.map((biz, idx) => (
            <span
              key={`${biz}-${idx}`}
              className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-slate-200 bg-[#F8FAFC] px-4 py-2 text-xs font-semibold text-[#0B1536] sm:text-sm"
            >
              <span
                className="h-2 w-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#9333EA]"
                aria-hidden="true"
              />
              {biz}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
