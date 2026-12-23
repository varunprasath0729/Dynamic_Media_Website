import { ArrowRight, Check, Info } from 'lucide-react'
import Reveal from './Reveal'
import { pricingPlans } from '../data/content'

export default function Pricing({ onSelectService }) {
  return (
    <section
      id="pricing"
      className="relative bg-[#FFFFFF] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full bg-[#EDE9FE] px-4 py-1.5 text-xs font-bold tracking-wider text-[#6D28D9] uppercase">
            Pricing Plans
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold text-[#0B1536] sm:text-4xl lg:text-[2.75rem]">
            Simple and Affordable Pricing
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">
            Straightforward packages crafted for small businesses — no hidden
            fees or confusing retainers.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-7 lg:grid-cols-3 lg:items-stretch">
          {pricingPlans.map((plan, index) => {
            const cardStyle =
              index === 0
                ? 'service-card-pink'
                : index === 1
                  ? 'service-card-blue'
                  : 'agency-card'
            const checkStyle =
              index === 0
                ? 'bg-[#FBCFE8] text-[#BE185D]'
                : index === 1
                  ? 'bg-[#BAE6FD] text-[#0369A1]'
                  : 'bg-[#E9D5FF] text-[#6D28D9]'
            const badgeStyle =
              index === 0
                ? 'bg-[#FFD43B] text-[#0B1536]'
                : index === 1
                  ? 'bg-white text-[#0369A1]'
                  : 'bg-[#EDE9FE] text-[#6D28D9]'

            return (
              <Reveal key={plan.id} delay={index * 0.08} className="h-full">
                <article
                  className={`flex h-full flex-col rounded-[2rem] p-7 sm:p-8 ${cardStyle}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-bold text-[#0B1536]">
                      {plan.name}
                    </h3>
                    <span
                      className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-bold tracking-wide uppercase ${badgeStyle}`}
                    >
                      {plan.badge}
                    </span>
                  </div>

                  <p className="mt-2 text-sm text-[#475569]">{plan.tagline}</p>

                  <div className="mt-6 border-y border-black/[0.08] py-5">
                    <div className="flex flex-wrap items-baseline gap-1">
                      <span
                        className={`font-display font-extrabold text-[#0B1536] ${
                          plan.unit
                            ? 'text-3xl sm:text-4xl'
                            : 'text-2xl sm:text-[1.7rem]'
                        }`}
                      >
                        {plan.price}
                      </span>
                      {plan.unit && (
                        <span className="text-sm font-semibold text-[#475569]">
                          {plan.unit}
                        </span>
                      )}
                    </div>
                  </div>

                  <ul className="mt-6 flex-1 space-y-3">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-3 text-sm font-medium text-[#1E293B]"
                      >
                        <span
                          className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${checkStyle}`}
                        >
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        {feat}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={() => onSelectService?.(plan.serviceOption)}
                      className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold sm:text-base ${
                        index === 0 ? 'btn-gold' : 'btn-primary'
                      }`}
                    >
                      {plan.ctaLabel}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={0.14} className="mt-10">
          <div className="mx-auto flex max-w-4xl items-start gap-3 rounded-2xl border border-slate-200 bg-[#F8FAFC] px-5 py-4 text-sm leading-relaxed text-[#334155] sm:items-center sm:justify-center">
            <Info
              className="mt-0.5 h-5 w-5 shrink-0 text-[#7C3AED] sm:mt-0"
              aria-hidden="true"
            />
            <p className="font-medium">
              Note: Paid advertising budgets, photography, video production and
              additional content are charged separately when required.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
