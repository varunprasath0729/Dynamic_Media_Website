import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Palette,
  Sparkles,
  TrendingUp,
} from 'lucide-react'
import dmMark from '../assets/dm-logo-mark.png'
import { heroHighlights, targetCustomers } from '../data/content'
import { InstagramIcon } from './SocialIcons'

export default function Hero({ onFreeCheckup }) {
  const marqueeItems = [...targetCustomers, ...targetCustomers]

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#F6F9FF] to-[#FFFFFF] pb-14 pt-10 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-16"
    >
      {/* Drifting soft light-agency aurora blobs */}
      <div
        className="animate-aurora-1 pointer-events-none absolute -top-24 left-1/4 h-[30rem] w-[30rem] rounded-full bg-[#38BDF8]/20 blur-[100px]"
        aria-hidden="true"
      />
      <div
        className="animate-aurora-2 pointer-events-none absolute -right-20 top-12 h-[30rem] w-[30rem] rounded-full bg-[#2563EB]/16 blur-[110px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-10 left-6 h-72 w-72 rounded-full bg-[#FFD43B]/22 blur-[100px]"
        aria-hidden="true"
      />
      <div
        className="bg-light-grid mask-radial-fade pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <div className="lg:col-span-6">
            <div className="hero-enter inline-flex items-center gap-2 rounded-full border border-[#2563EB]/20 bg-[#EFF6FF] px-4 py-1.5 text-xs font-bold tracking-wider text-[#2563EB] uppercase shadow-sm">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#F59E0B]" aria-hidden="true" />
              Creative Digital Marketing Solutions
            </div>

            <h1 className="hero-enter hero-delay-1 mt-6 font-display text-4xl font-extrabold leading-[1.08] text-[#0B1F3A] sm:text-5xl lg:text-[3.65rem]">
              Help Customers Find Your Business{' '}
              <span className="text-gradient-brand">Online.</span>
            </h1>

            <p className="hero-enter hero-delay-2 mt-6 max-w-xl text-base leading-relaxed text-[#475569] sm:text-lg">
              We help local businesses build a strong digital presence through
              creative social media content, effective online branding and Google
              Business Profile optimization — all at affordable prices.
            </p>

            {/* Dual CTAs */}
            <div className="hero-enter hero-delay-3 mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  onFreeCheckup?.()
                }}
                className="btn-primary inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold"
              >
                Get a Free Check-up
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-3.5 text-base font-semibold text-[#0B1F3A] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#2563EB]/40 hover:text-[#2563EB] hover:shadow-md"
              >
                Explore Our Services
              </a>
            </div>

            {/* Brand Highlights */}
            <ul
              aria-label="Brand highlights"
              className="hero-enter hero-delay-4 mt-10 grid grid-cols-1 gap-3 border-t border-slate-200/80 pt-6 sm:grid-cols-2"
            >
              {heroHighlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-sm font-semibold text-[#0B1F3A]"
                >
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FEF3C7] text-[#D97706]">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Right Floating 3D DM Logo Stage */}
          <div className="perspective-stage hero-enter hero-delay-2 relative flex items-center justify-center py-6 lg:col-span-6 lg:py-0">
            <div className="relative flex h-[22rem] w-[22rem] items-center justify-center sm:h-[28rem] sm:w-[28rem] lg:h-[31rem] lg:w-[31rem]">
              {/* Soft pulsing halo */}
              <div
                className="animate-halo-pulse pointer-events-none absolute inset-10 rounded-full bg-gradient-to-tr from-[#2563EB]/25 via-[#0EA5E9]/22 to-[#FFD43B]/28 blur-3xl"
                aria-hidden="true"
              />

              {/* Outer rotating dashed orbit */}
              <div
                className="animate-spin-slow pointer-events-none absolute inset-0 rounded-full border-2 border-dashed border-[#2563EB]/25"
                aria-hidden="true"
              >
                <span className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full bg-[#2563EB] shadow-[0_0_16px_rgba(37,99,235,0.75)]" />
                <span className="absolute bottom-6 left-9 h-3.5 w-3.5 rounded-full bg-[#F5B93B] shadow-[0_0_16px_rgba(245,185,59,0.8)]" />
              </div>

              {/* Inner counter-rotating gradient arc ring */}
              <div
                className="animate-spin-reverse pointer-events-none absolute inset-8 rounded-full sm:inset-10"
                style={{
                  background:
                    'conic-gradient(from 0deg, transparent 0%, rgba(37,99,235,0.55) 22%, transparent 40%, rgba(14,165,233,0.45) 65%, rgba(245,185,59,0.5) 82%, transparent 96%)',
                  WebkitMask:
                    'radial-gradient(farthest-side, transparent calc(100% - 2.5px), #000 calc(100% - 1px))',
                  mask: 'radial-gradient(farthest-side, transparent calc(100% - 2.5px), #000 calc(100% - 1px))',
                }}
                aria-hidden="true"
              />

              {/* Calm inner circle frame */}
              <div
                className="pointer-events-none absolute inset-14 rounded-full border border-slate-200/80 bg-white/40 sm:inset-16"
                aria-hidden="true"
              />

              {/* Floating White Crystal Medallion holding the original DM Logo */}
              <div className="animate-float-3d relative flex h-48 w-48 items-center justify-center rounded-[2.75rem] border border-white bg-gradient-to-br from-white via-[#F8FBFF] to-[#EEF4FF] p-8 shadow-[0_32px_70px_-18px_rgba(37,99,235,0.34),0_10px_24px_-10px_rgba(11,31,58,0.12),inset_0_2px_4px_rgba(255,255,255,0.95)] sm:h-60 sm:w-60 sm:p-10">
                <div
                  className="pointer-events-none absolute inset-0 rounded-[2.75rem] bg-[radial-gradient(circle_at_25%_20%,rgba(14,165,233,0.14),transparent_60%)]"
                  aria-hidden="true"
                />
                <img
                  src={dmMark}
                  alt="Floating Dynamic Media DM monogram logo"
                  className="relative h-full w-full object-contain drop-shadow-[0_12px_20px_rgba(11,31,58,0.16)]"
                  loading="eager"
                />
              </div>

              {/* Smooth floating capability chips */}
              <div className="glass-white animate-float-a absolute left-0 top-6 flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-xs font-semibold text-[#0B1F3A] sm:-left-4 sm:top-10">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#0EA5E9] text-white shadow-sm">
                  <InstagramIcon className="h-4 w-4" />
                </span>
                <div>
                  <span className="block leading-tight">Instagram</span>
                  <span className="text-[11px] font-normal text-[#475569]">
                    Creative Posts
                  </span>
                </div>
              </div>

              <div className="glass-white animate-float-b absolute right-0 top-14 flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-xs font-semibold text-[#0B1F3A] sm:-right-4 sm:top-16">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#FFD43B] to-[#F59E0B] text-[#0B1F3A] shadow-sm">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <span className="block leading-tight">Google Maps</span>
                  <span className="text-[11px] font-normal text-[#475569]">
                    Profile Setup
                  </span>
                </div>
              </div>

              <div className="glass-white animate-float-c absolute bottom-6 left-2 flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-xs font-semibold text-[#0B1F3A] sm:bottom-8 sm:-left-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#0B1F3A] text-white shadow-sm">
                  <Palette className="h-4 w-4" />
                </span>
                <div>
                  <span className="block leading-tight">Brand Design</span>
                  <span className="text-[11px] font-normal text-[#475569]">
                    Posters &amp; Reels
                  </span>
                </div>
              </div>

              <div className="glass-white animate-float-d absolute bottom-10 right-0 flex items-center gap-2 rounded-full border-[#F5B93B]/50 px-4 py-2 text-xs font-bold text-[#0B1F3A] sm:bottom-12 sm:-right-2">
                <TrendingUp className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                Local Growth Focus
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Smooth Infinite Target Industries Marquee */}
      <div className="marquee-wrapper relative mt-14 overflow-hidden border-y border-slate-200/80 bg-[#F4F7FC]/85 py-4 sm:mt-20">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#F4F7FC] to-transparent sm:w-28"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#F4F7FC] to-transparent sm:w-28"
          aria-hidden="true"
        />
        <div className="animate-marquee items-center gap-4">
          {marqueeItems.map((biz, idx) => (
            <span
              key={`${biz}-${idx}`}
              className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-[#0B1F3A] shadow-sm sm:text-sm"
            >
              <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#0EA5E9]" aria-hidden="true" />
              {biz}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
