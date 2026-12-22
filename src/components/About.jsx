import { ArrowRight, Briefcase, MapPin, User } from 'lucide-react'
import aboutStudioImg from '../assets/about-studio.jpg'
import dmMark from '../assets/dm-logo-mark.png'
import Reveal from './Reveal'
import { siteConfig } from '../config/site'

export default function About({ onWorkTogether }) {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#F4F7FC] py-20 sm:py-24 lg:py-28"
    >
      <div
        className="animate-aurora-1 pointer-events-none absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-[#0EA5E9]/14 blur-[100px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Founder Studio Placeholder with floating DM emblem */}
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto max-w-md">
              <div
                className="pointer-events-none absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-[#2563EB]/16 via-transparent to-[#FFD43B]/25 blur-2xl"
                aria-hidden="true"
              />
              <div className="agency-card relative overflow-hidden rounded-[2rem]">
                <img
                  src={aboutStudioImg}
                  alt="Minimalist editorial illustration of the Dynamic Media creative workspace desk — founder photograph placeholder"
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                />
                <div className="flex items-center justify-between border-t border-slate-200/80 bg-white px-5 py-3.5">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#0B1F3A]">
                    <User className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                    Founder Photograph Placeholder
                  </span>
                  <span className="rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-[11px] font-bold text-[#92400E]">
                    Chennai
                  </span>
                </div>
              </div>

              {/* Floating DM badge */}
              <div className="glass-white animate-float-a absolute -right-3 -top-5 flex h-16 w-16 items-center justify-center rounded-2xl p-2.5 sm:-right-5">
                <img
                  src={dmMark}
                  alt=""
                  aria-hidden="true"
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <span className="inline-flex items-center rounded-full border border-[#2563EB]/20 bg-white px-4 py-1.5 text-xs font-bold tracking-wider text-[#2563EB] uppercase shadow-sm">
              About Dynamic Media
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-[#0B1F3A] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              Meet the Mind Behind{' '}
              <span className="text-gradient-brand">Dynamic Media</span>
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#475569] sm:text-[1.05rem]">
              <p>
                Dynamic Media is an independently operated digital marketing
                service created with a simple mission: to make digital marketing
                accessible and affordable for local businesses.
              </p>
              <p>
                I work directly with business owners to understand their
                requirements, create meaningful content and help them establish a
                professional online presence.
              </p>
              <p>
                My approach combines creativity, technology and personalized
                communication to provide practical digital marketing solutions.
              </p>
            </div>

            <div className="agency-card mt-8 grid gap-4 rounded-3xl p-5 sm:grid-cols-3 sm:p-6">
              <div className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FEF3C7] text-[#B45309]">
                  <User className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-bold tracking-wider text-[#64748B] uppercase">
                    Founder
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[#0B1F3A]">
                    {siteConfig.founderName}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                  <Briefcase className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-bold tracking-wider text-[#64748B] uppercase">
                    Designation
                  </p>
                  <p className="mt-0.5 text-sm font-bold leading-snug text-[#0B1F3A]">
                    {siteConfig.founderRole}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0B1F3A] text-[#FFD43B]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-bold tracking-wider text-[#64748B] uppercase">
                    Location
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[#0B1F3A]">
                    {siteConfig.shortLocation}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={onWorkTogether}
                className="btn-primary inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold"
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
