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
      className="relative overflow-hidden bg-[#FFFFFF] py-20 sm:py-24 lg:py-28"
    >
      <div
        className="pointer-events-none absolute -right-24 top-20 h-80 w-80 rounded-full bg-[#0EA5E9]/10 blur-[100px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/20 bg-[#EFF6FF] px-4 py-1.5 text-xs font-bold tracking-wider text-[#2563EB] uppercase">
            Our Services
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold text-[#0B1F3A] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
            Grow Your Business with Our{' '}
            <span className="text-gradient-brand">Digital Solutions</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">
            Simple, affordable and effective digital marketing services designed
            for small businesses.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {primaryServices.map((service, index) => {
            const isFeatured = index === 0
            const ServiceIcon = isFeatured ? InstagramIcon : MapPin

            return (
              <Reveal key={service.id} delay={index * 0.1} className="h-full">
                <article
                  className={`flex h-full flex-col rounded-[2rem] p-7 sm:p-9 ${
                    isFeatured ? 'agency-card-featured' : 'agency-card'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-bold tracking-wider text-[#0B1F3A] uppercase">
                      Service {service.number}
                    </span>
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${
                        isFeatured
                          ? 'bg-[#FFD43B] text-[#0B1F3A]'
                          : 'bg-[#EFF6FF] text-[#2563EB]'
                      }`}
                    >
                      {service.badge}
                    </span>
                  </div>

                  <div className="mt-6 flex items-start gap-4">
                    <span
                      className={`inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl shadow-md ${
                        isFeatured
                          ? 'bg-gradient-to-br from-[#2563EB] to-[#0EA5E9] text-white'
                          : 'bg-[#0B1F3A] text-[#FFD43B]'
                      }`}
                    >
                      <ServiceIcon className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-2xl font-bold text-[#0B1F3A] sm:text-[1.7rem]">
                        {service.title}
                      </h3>
                      <p className="mt-1 font-display text-base font-bold text-[#2563EB] sm:text-lg">
                        {service.price}
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-base leading-relaxed text-[#475569]">
                    {service.description}
                  </p>

                  <ul className="mt-6 grid gap-3 border-t border-slate-200/80 pt-6">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm font-medium text-[#1E293B] sm:text-[0.95rem]"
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
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {service.disclaimer && (
                    <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-[#FFFBEB] p-4 text-xs leading-relaxed font-medium text-[#78350F] sm:text-sm">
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
                      className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3.5 text-base font-semibold ${
                        isFeatured ? 'btn-primary' : 'btn-gold'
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

        {/* Additional Services — Custom Pricing */}
        <Reveal delay={0.14} className="mt-12">
          <div className="relative overflow-hidden rounded-[2rem] border border-blue-100 bg-gradient-to-br from-[#F4F7FC] via-[#FFFFFF] to-[#EFF6FF] p-7 shadow-[0_20px_50px_-24px_rgba(37,99,235,0.18)] sm:p-10 lg:p-12">
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#FFD43B]/20 blur-[80px]"
              aria-hidden="true"
            />
            <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#0B1F3A] px-3.5 py-1 text-xs font-bold tracking-wider text-[#FFD43B] uppercase">
                  Custom Pricing
                </span>
                <h3 className="mt-4 font-display text-2xl font-extrabold text-[#0B1F3A] sm:text-3xl">
                  Additional Creative Services
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#475569]">
                  Need extra design or campaign support? These additional services
                  can be offered based on availability and your business needs.
                </p>
                <button
                  type="button"
                  onClick={() => onSelectService?.('Custom Marketing Package')}
                  className="btn-primary mt-7 inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold sm:text-base"
                >
                  Request a Custom Quote
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-7">
                {additionalServices.map((item) => {
                  const Icon = additionalIconMap[item.icon] || Sparkles
                  return (
                    <div
                      key={item.title}
                      className="flex items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-white px-4 py-4 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#2563EB]/40 hover:shadow-md"
                    >
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="text-sm font-semibold text-[#0B1F3A]">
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
