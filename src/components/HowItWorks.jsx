import {
  BarChart3,
  ClipboardList,
  SearchCheck,
  Sparkles,
} from 'lucide-react'
import Reveal from './Reveal'
import { processSteps } from '../data/content'

const stepIconMap = {
  search: SearchCheck,
  clipboard: ClipboardList,
  sparkles: Sparkles,
  chart: BarChart3,
}

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-[#FFFFFF] py-20 sm:py-24 lg:py-28"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-[#2563EB]/20 bg-[#EFF6FF] px-4 py-1.5 text-xs font-bold tracking-wider text-[#2563EB] uppercase">
            How It Works
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold text-[#0B1F3A] sm:text-4xl lg:text-[2.75rem]">
            A Simple <span className="text-gradient-brand">Four-Step Process</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">
            From your initial free check-up to monthly content reviews, every step
            is clear, collaborative and easy to follow.
          </p>
        </Reveal>

        <div className="relative mt-16">
          {/* Animated gradient connecting line on desktop */}
          <div
            className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-14 hidden h-0.5 bg-gradient-to-r from-[#2563EB]/25 via-[#0EA5E9] to-[#F5B93B]/60 lg:block"
            aria-hidden="true"
          />

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {processSteps.map((step, index) => {
              const Icon = stepIconMap[step.icon] || Sparkles
              const isGold = index === 1 || index === 3

              return (
                <Reveal key={step.number} delay={index * 0.08} className="relative h-full">
                  <div className="agency-card group relative flex h-full flex-col items-start rounded-3xl p-6 lg:items-center lg:text-center">
                    {index < processSteps.length - 1 && (
                      <div
                        className="pointer-events-none absolute -bottom-6 left-11 h-6 w-0.5 bg-gradient-to-b from-[#2563EB]/50 to-transparent md:hidden"
                        aria-hidden="true"
                      />
                    )}

                    <div className="relative z-10 flex items-center gap-3 lg:flex-col lg:gap-0">
                      <span
                        className={`inline-flex h-16 w-16 items-center justify-center rounded-2xl shadow-lg transition-transform duration-300 group-hover:scale-110 ${
                          isGold
                            ? 'bg-gradient-to-br from-[#FFD43B] to-[#F59E0B] text-[#0B1F3A] shadow-[#F5B93B]/30'
                            : 'bg-gradient-to-br from-[#2563EB] to-[#0EA5E9] text-white shadow-[#2563EB]/30'
                        }`}
                      >
                        <Icon className="h-7 w-7" aria-hidden="true" />
                      </span>
                      <span className="inline-flex items-center rounded-full border border-slate-200 bg-[#F4F7FC] px-3 py-0.5 font-display text-xs font-bold text-[#2563EB] lg:mt-4">
                        Step {step.number}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-xl font-bold text-[#0B1F3A]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
