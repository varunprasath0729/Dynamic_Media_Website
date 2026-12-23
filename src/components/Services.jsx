import {
  AlertCircle,
  ArrowRight,
  Check,
  Film,
  Image as ImageIcon,
  LayoutGrid,
  MapPin,
  Megaphone,
  PenTool,
  Sparkles,
} from 'lucide-react'
import { InstagramIcon } from './SocialIcons'
import Reveal from './Reveal'
import { additionalServices, primaryServices } from '../data/content'

const additionalIconMap = {
  image: ImageIcon,
  pen: PenTool,
  sparkles: Sparkles,
  megaphone: Megaphone,
  film: Film,
  layout: LayoutGrid,
}

export default function Services({ onSelectService }) {
  return (
    <section
      id="services"
      className="relative bg-[#FFFFFF] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#EDE9FE] px-4 py-1.5 text-xs font-bold tracking-wider text-[#6D28D9] uppercase">
            Our Services
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold text-[#0B1536] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
            Grow Your Business with Our Digital Solutions
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">
            Simple, affordable and effective digital marketing services designed
            for small businesses.
          </p>
        </Reveal>

        {/* Signature Pastel Pink & Pastel Sky Blue Service Cards */}
        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {primaryServices.map((service, index) => {
            const isPink = index === 0
            const ServiceIcon = isPink ? InstagramIcon : MapPin

            return (
              <Reveal key={service.id} delay={index * 0.08} className="h-full">
                <article
                  className={`flex h-full flex-col rounded-[2rem] p-7 sm:p-9 ${
                    isPink ? 'service-card-pink' : 'service-card-blue'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/85 px-3.5 py-1 text-xs font-bold tracking-wider text-[#0B1536] uppercase shadow-sm">
                      Service {service.number}
                    </span>
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${
                        isPink
                          ? 'bg-[#DB2777]/12 text-[#BE185D]'
                          : 'bg-[#0284C7]/12 text-[#0369A1]'
                      }`}
                    >
                      {service.badge}
                    </span>
                  </div>

                  <div className="mt-6 flex items-start gap-4">
                    <span
                      className={`inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl shadow-md ${
                        isPink
                          ? 'bg-gradient-to-br from-[#F97316] via-[#EC4899] to-[#9333EA] text-white'
                          : 'bg-gradient-to-br from-[#0EA5E9] to-[#2563EB] text-white'
                      }`}
                    >
                      <ServiceIcon className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-2xl font-bold text-[#0B1536] sm:text-[1.7rem]">
                        {service.title}
                      </h3>
                      <p
                        className={`mt-1.5 inline-flex items-center rounded-full px-3.5 py-1 font-display text-sm font-bold sm:text-base ${
                          isPink
                            ? 'bg-white/90 text-[#9D174D]'
                            : 'bg-white/90 text-[#075985]'
                        }`}
                      >
                        {service.price}
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-base leading-relaxed text-[#334155]">
                    {service.description}
                  </p>

                  <ul className="mt-6 grid gap-3 border-t border-black/[0.07] pt-6">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm font-medium text-[#1E293B] sm:text-[0.95rem]"
                      >
                        <span
                          className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            isPink
                              ? 'bg-[#FBCFE8] text-[#BE185D]'
                              : 'bg-[#BAE6FD] text-[#0369A1]'
                          }`}
                        >
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {service.disclaimer && (
                    <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-amber-200/80 bg-[#FFFBEB]/90 p-4 text-xs leading-relaxed font-medium text-[#78350F] sm:text-sm">
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]"
                        aria-hidden="true"
                      />
                      <p>{service.disclaimer}</p>
                    </div>
                  )}

                  <div className="mt-auto pt-8">
                    <button
                      type="button"
                      onClick={() => onSelectService?.(service.serviceOption)}
                      className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3.5 text-base font-bold ${
                        isPink ? 'btn-primary' : 'btn-gold'
                      }`}
                    >
                      Enquire Now
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>

        {/* Additional Services — Bold Electric Banner Style */}
        <Reveal delay={0.12} className="mt-12">
          <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-[#F8FAFC] p-7 sm:p-10 lg:p-12">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#FEF3C7] px-3.5 py-1 text-xs font-bold tracking-wider text-[#92400E] uppercase">
                  Custom Pricing
                </span>
                <h3 className="mt-4 font-display text-2xl font-extrabold text-[#0B1536] sm:text-3xl">
                  Additional Creative Services
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#475569]">
                  Need extra design or campaign support? These additional
                  services can be offered based on availability and your
                  business needs.
                </p>
                <button
                  type="button"
                  onClick={() => onSelectService?.('Custom Marketing Package')}
                  className="btn-gold mt-7 inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold sm:text-base"
                >
                  Request a Custom Quote
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-7">
                {additionalServices.map((item, idx) => {
                  const Icon = additionalIconMap[item.icon] || Sparkles
                  const tints = [
                    'bg-[#E9D5FF] text-[#6D28D9]',
                    'bg-[#BAE6FD] text-[#0369A1]',
                    'bg-[#FEF08A] text-[#854D0E]',
                    'bg-[#BBF7D0] text-[#15803D]',
                    'bg-[#FCE7F3] text-[#BE185D]',
                    'bg-[#DBEAFE] text-[#1D4ED8]',
                  ]
                  return (
                    <div
                      key={item.title}
                      className="flex items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-white px-4 py-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#7C3AED]/35 hover:shadow-md"
                    >
                      <span
                        className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                          tints[idx % tints.length]
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="text-sm font-semibold text-[#0B1536]">
                        {item.title}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
