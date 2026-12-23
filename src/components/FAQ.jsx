import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus } from 'lucide-react'
import Reveal from './Reveal'
import { faqItems } from '../data/content'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  const toggleIndex = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx))
  }

  return (
    <section
      id="faq"
      className="relative bg-[#F8FAFC] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <span className="inline-flex items-center rounded-full bg-[#E0F2FE] px-4 py-1.5 text-xs font-bold tracking-wider text-[#0369A1] uppercase">
            FAQ
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold text-[#0B1536] sm:text-4xl lg:text-[2.75rem]">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">
            Clear answers to common questions before we start working together.
          </p>
        </Reveal>

        <div className="mt-12 space-y-4">
          {faqItems.map((item, idx) => {
            const isOpen = openIndex === idx
            const panelId = `faq-panel-${idx}`
            const buttonId = `faq-button-${idx}`

            return (
              <Reveal key={item.question} delay={idx * 0.04}>
                <div
                  className={`overflow-hidden rounded-3xl border bg-white transition-all ${
                    isOpen
                      ? 'border-[#7C3AED]/35 shadow-[0_14px_34px_-18px_rgba(124,58,237,0.22)]'
                      : 'border-slate-200/80 shadow-sm hover:border-slate-300'
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleIndex(idx)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <span className="font-display text-base font-bold text-[#0B1536] sm:text-lg">
                        {item.question}
                      </span>
                      <span
                        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${
                          isOpen
                            ? 'bg-[#FFD43B] text-[#0B1536]'
                            : 'bg-[#EDE9FE] text-[#6D28D9]'
                        }`}
                        aria-hidden="true"
                      >
                        {isOpen ? (
                          <Minus className="h-4 w-4" />
                        ) : (
                          <Plus className="h-4 w-4" />
                        )}
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <div className="border-t border-slate-100 px-6 pb-5 pt-4 text-sm leading-relaxed text-[#475569] sm:text-base">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
