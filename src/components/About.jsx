import { ArrowRight, Briefcase, MapPin, User } from 'lucide-react'
import aboutStudioImg from '../assets/about-studio.jpg'
import Reveal from './Reveal'
import { siteConfig } from '../config/site'

export default function About({ onWorkTogether }) {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#FFFFFF] py-20 sm:py-24 lg:py-28"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Founder Studio Placeholder framed with signature Sunshine Yellow shape from reference */}
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto max-w-md">
              <div
                className="pointer-events-none absolute -inset-3 -rotate-3 rounded-[2.5rem] bg-[#FFD43B]"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white shadow-[0_24px_54px_-22px_rgba(11,21,54,0.22)]">
                <img
                  src={aboutStudioImg}
                  alt="Minimalist editorial illustration of the Dynamic Media creative workspace desk — founder photograph placeholder"
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                />
                <div className="flex items-center justify-between border-t border-slate-100 bg-white px-5 py-3.5">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#0B1536]">
                    <User className="h-4 w-4 text-[#7C3AED]" aria-hidden="true" />
                    Founder Photograph Placeholder
                  </span>
                  <span className="rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-[11px] font-bold text-[#92400E]">
                    Chennai
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <span className="inline-flex items-center rounded-full bg-[#FEF3C7] px-4 py-1.5 text-xs font-bold tracking-wider text-[#92400E] uppercase">
              About Dynamic Media
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-[#0B1536] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              Meet the Mind Behind Dynamic Media
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#475569] sm:text-[1.05rem]">
              <p>
                Dynamic Media is an independently operated digital marketing
                service created with a simple mission: to make digital marketing
                accessible and affordable for local businesses.
              </p>
              <p>
                I work directly with business owners to understand their
                requirements, create meaningful content and help them establish
                a professional online presence.
              </p>
              <p>
                My approach combines creativity, technology and personalized
                communication to provide practical digital marketing solutions.
              </p>
            </div>

            {/* 3 pastel info pills matching reference About Me cards */}
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-4">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FEF08A] text-[#0B1536]">
                  <User className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-3 text-[11px] font-bold tracking-wider text-[#64748B] uppercase">
                  Founder
                </p>
                <p className="mt-0.5 text-sm font-bold text-[#0B1536]">
                  {siteConfig.founderName}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-4">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E9D5FF] text-[#6D28D9]">
                  <Briefcase className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-3 text-[11px] font-bold tracking-wider text-[#64748B] uppercase">
                  Designation
                </p>
                <p className="mt-0.5 text-sm font-bold leading-snug text-[#0B1536]">
                  {siteConfig.founderRole}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-4">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#BBF7D0] text-[#15803D]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-3 text-[11px] font-bold tracking-wider text-[#64748B] uppercase">
                  Location
                </p>
                <p className="mt-0.5 text-sm font-bold text-[#0B1536]">
                  {siteConfig.shortLocation}
                </p>
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={onWorkTogether}
                className="btn-gold inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-7 py-3.5 text-base font-bold"
              >
                Let&apos;s Work Together
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
