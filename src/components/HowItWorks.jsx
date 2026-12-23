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

/* Exact 4 pastel circle colors from the reference mockup */
const stepCircleColors = [
  'bg-[#E9D5FF] text-[#6D28D9]', // Step 1: Soft Lavender
  'bg-[#BAE6FD] text-[#0369A1]', // Step 2: Soft Sky Blue
  'bg-[#FEF08A] text-[#0B1536]', // Step 3: Soft Sunny Yellow
  'bg-[#BBF7D0] text-[#15803D]', // Step 4: Soft Mint Green
]

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative bg-[#FFFFFF] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full bg-[#E0F2FE] px-4 py-1.5 text-xs font-bold tracking-wider text-[#0369A1] uppercase">
            How It Works
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold text-[#0B1536] sm:text-4xl lg:text-[2.75rem]">
            A Simple Four-Step Process
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">
            From your initial free check-up to monthly content reviews, every
            step is clear, collaborative and easy to follow.
          </p>
        </Reveal>

        <div className="relative mt-16">
          {/* Connecting dashed line on desktop */}
          <div
            className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-16 hidden h-0.5 border-t-2 border-dashed border-slate-300 lg:block"
            aria-hidden="true"
          />

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {processSteps.map((step, index) => {
              const Icon = stepIconMap[step.icon] || Sparkles

              return (
                <Reveal
                  key={step.number}
                  delay={index * 0.08}
                  className="relative h-full"
                >
                  <div className="agency-card group relative flex h-full flex-col items-start rounded-3xl p-6 lg:items-center lg:text-center">
                    <div className="relative z-10 flex items-center gap-3 lg:flex-col lg:gap-0">
                      <span
                        className={`inline-flex h-16 w-16 items-center justify-center rounded-full shadow-sm transition-transform duration-300 group-hover:scale-110 ${
                          stepCircleColors[index % stepCircleColors.length]
                        }`}
                      >
                        <Icon className="h-7 w-7" aria-hidden="true" />
                      </span>
                      <span className="inline-flex items-center rounded-full bg-[#F1F5F9] px-3 py-0.5 font-display text-xs font-bold text-[#0B1536] lg:mt-4">
                        Step {step.number}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-xl font-bold text-[#0B1536]">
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
