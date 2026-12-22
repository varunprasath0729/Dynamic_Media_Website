import { ArrowRight, Check, Info } from 'lucide-react'
import Reveal from './Reveal'
import { pricingPlans } from '../data/content'

export default function Pricing({ onSelectService }) {
  return (
    <section
      id="pricing"
      className="relative overflow-hidden bg-[#FFFFFF] py-20 sm:py-24 lg:py-28"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-[#2563EB]/8 blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-[#2563EB]/20 bg-[#EFF6FF] px-4 py-1.5 text-xs font-bold tracking-wider text-[#2563EB] uppercase">
            Pricing Plans
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold text-[#0B1F3A] sm:text-4xl lg:text-[2.75rem]">
            Simple and{' '}
            <span className="text-gradient-brand">Affordable Pricing</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">
            Straightforward packages crafted for small businesses — no hidden fees
            or confusing retainers.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-7 lg:grid-cols-3 lg:items-stretch">
          {pricingPlans.map((plan, index) => {
            const isFeatured = plan.featured
            return (
              <Reveal key={plan.id} delay={index * 0.08} className="h-full">
                <article
                  className={`flex h-full flex-col rounded-[2rem] p-7 sm:p-8 ${
                    isFeatured ? 'agency-card-featured' : 'agency-card'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-bold text-[#0B1F3A]">
                      {plan.name}
                    </h3>
                    <span
                      className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-bold tracking-wide uppercase ${
                        isFeatured
                          ? 'bg-[#FFD43B] text-[#0B1F3A]'
                          : 'bg-[#EFF6FF] text-[#2563EB]'
                      }`}
                    >
                      {plan.badge}
                    </span>
                  </div>

                  <p className="mt-2 text-sm text-[#475569]">{plan.tagline}</p>

                  <div className="mt-6 border-y border-slate-200/80 py-5">
                    <div className="flex flex-wrap items-baseline gap-1">
                      <span
                        className={`font-display font-extrabold ${
                          isFeatured ? 'text-[#2563EB]' : 'text-[#0B1F3A]'
                        } ${
                          plan.unit ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-[1.7rem]'
                        }`}
                      >
                        {plan.price}
                      </span>
                      {plan.unit && (
                        <span className="text-sm font-semibold text-[#64748B]">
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
                          className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            isFeatured
                              ? 'bg-[#DBEAFE] text-[#2563EB]'
                              : 'bg-[#FEF3C7] text-[#B45309]'
                          }`}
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
                      className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold sm:text-base ${
                        isFeatured ? 'btn-primary' : 'btn-gold'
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
          <div className="mx-auto flex max-w-4xl items-start gap-3 rounded-2xl border border-slate-200 bg-[#F4F7FC] px-5 py-4 text-sm leading-relaxed text-[#334155] sm:items-center sm:justify-center">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB] sm:mt-0" aria-hidden="true" />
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
