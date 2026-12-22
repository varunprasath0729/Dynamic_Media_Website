import {
  CalendarCheck,
  Compass,
  MessageCircle,
  Palette,
  ShieldCheck,
  Wallet,
} from 'lucide-react'
import Reveal from './Reveal'
import { whyChooseFeatures } from '../data/content'

const iconMap = {
  wallet: Wallet,
  palette: Palette,
  compass: Compass,
  message: MessageCircle,
  shield: ShieldCheck,
  calendar: CalendarCheck,
}

const badgeStyles = {
  yellow: 'bg-[#FEF3C7] text-[#B45309]',
  periwinkle: 'bg-[#EFF6FF] text-[#2563EB]',
  beige: 'bg-[#0B1F3A] text-[#FFD43B]',
}

export default function WhyChoose() {
  return (
    <section
      aria-labelledby="why-choose-heading"
      className="relative overflow-hidden bg-[#F4F7FC] py-20 sm:py-24 lg:py-28"
    >
      <div
        className="animate-aurora-1 pointer-events-none absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-[#2563EB]/10 blur-[100px]"
        aria-hidden="true"
      />
      <div
        className="bg-light-grid mask-radial-fade pointer-events-none absolute inset-0 opacity-70"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-[#F5B93B]/50 bg-[#FEF9E7] px-4 py-1.5 text-xs font-bold tracking-wider text-[#92400E] uppercase">
            Why Choose Dynamic Media?
          </span>
          <h2
            id="why-choose-heading"
            className="mt-5 font-display text-3xl font-extrabold text-[#0B1F3A] sm:text-4xl lg:text-[2.75rem]"
          >
            Big Ideas for{' '}
            <span className="text-gradient-brand">Small Businesses</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">
            Practical, creative and transparent digital marketing built for local
            entrepreneurs who value quality and personal attention.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseFeatures.map((feature, index) => {
            const Icon = iconMap[feature.icon] || Palette
            return (
              <Reveal key={feature.title} delay={index * 0.06} className="h-full">
                <div className="agency-card group flex h-full flex-col rounded-3xl p-7">
                  <span
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 ${
                      badgeStyles[feature.accent] || badgeStyles.yellow
                    }`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold text-[#0B1F3A]">
                    {feature.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569] sm:text-[0.95rem]">
                    {feature.description}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
