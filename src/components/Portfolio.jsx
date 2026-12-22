import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Eye, Sparkles, X } from 'lucide-react'
import Reveal from './Reveal'
import { portfolioItems } from '../data/content'

export default function Portfolio() {
  const [selectedItem, setSelectedItem] = useState(null)

  useEffect(() => {
    if (!selectedItem) return
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedItem(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedItem])

  return (
    <section
      id="portfolio"
      className="relative overflow-hidden bg-[#F4F7FC] py-20 sm:py-24 lg:py-28"
    >
      <div
        className="animate-aurora-2 pointer-events-none absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-[#2563EB]/10 blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#F5B93B]/50 bg-[#FEF9E7] px-4 py-1.5 text-xs font-bold tracking-wider text-[#92400E] uppercase">
            <Sparkles className="h-3.5 w-3.5 text-[#D97706]" aria-hidden="true" />
            Portfolio
          </span>
          <h2 className="mt-5 font-display text-3xl font-extrabold text-[#0B1F3A] sm:text-4xl lg:text-[2.75rem]">
            Creativity That Speaks for{' '}
            <span className="text-gradient-brand">Your Business</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">
            Explore sample designs that demonstrate our creative approach to
            digital marketing. Every piece below is labeled as concept / sample
            work.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {portfolioItems.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.08} className="h-full">
              <article className="agency-card group flex h-full flex-col overflow-hidden rounded-[2rem]">
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  className="relative block aspect-square w-full cursor-pointer overflow-hidden border-b border-slate-200/70 bg-white text-left focus-visible:outline-offset-[-4px]"
                  aria-label={`Preview ${item.title}`}
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3.5 top-3.5 inline-flex items-center rounded-full border border-[#F5B93B]/60 bg-white/95 px-3 py-1 text-[11px] font-bold tracking-wide text-[#0B1F3A] shadow-sm backdrop-blur-sm">
                    {item.label}
                  </span>
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#0B1F3A]/0 transition-colors duration-300 group-hover:bg-[#0B1F3A]/35">
                    <span className="inline-flex translate-y-2 items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#0B1F3A] opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <Eye className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                      Preview Design
                    </span>
                  </div>
                </button>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#2563EB]">
                      {item.category}
                    </span>
                  </div>

                  <h3 className="mt-3.5 font-display text-xl font-bold leading-snug text-[#0B1F3A]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#475569]">
                    {item.shortDescription}
                  </p>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => setSelectedItem(item)}
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-slate-200 bg-[#F4F7FC] px-5 py-2.5 text-sm font-bold text-[#0B1F3A] transition-all hover:border-[#2563EB]/40 hover:bg-[#2563EB] hover:text-white"
                    >
                      <Eye className="h-4 w-4" aria-hidden="true" />
                      View Design
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Image Preview Popup Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0B1F3A]/65 p-4 backdrop-blur-sm sm:p-6"
            onClick={() => setSelectedItem(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="portfolio-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[2rem] border border-slate-200 bg-white shadow-2xl md:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close design preview"
                className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-[#0B1F3A] shadow-md transition-colors hover:bg-[#EFF6FF] hover:text-[#2563EB]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="bg-[#F4F7FC] p-4 sm:p-6 md:col-span-7 md:border-r md:border-slate-200">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.alt}
                  className="mx-auto aspect-square w-full max-w-md rounded-2xl border border-slate-200 object-cover shadow-sm"
                />
              </div>

              <div className="flex flex-col justify-center p-6 sm:p-8 md:col-span-5">
                <span className="inline-flex w-fit items-center rounded-full bg-[#FFD43B] px-3.5 py-1 text-xs font-bold text-[#0B1F3A]">
                  {selectedItem.label}
                </span>
                <p className="mt-4 text-xs font-bold tracking-wider text-[#2563EB] uppercase">
                  {selectedItem.category}
                </p>
                <h3
                  id="portfolio-modal-title"
                  className="mt-1.5 font-display text-2xl font-extrabold text-[#0B1F3A]"
                >
                  {selectedItem.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#475569] sm:text-[0.95rem]">
                  {selectedItem.details}
                </p>
                <div className="mt-6 rounded-2xl border border-slate-200 bg-[#F4F7FC] px-4 py-3 text-xs text-[#0B1F3A]">
                  <span className="font-bold">Format:</span> {selectedItem.format}
                  <span className="mt-1 block text-[#475569]">
                    Illustrative concept work created solely to showcase visual
                    style — not a past client project.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  className="btn-primary mt-6 inline-flex w-full cursor-pointer items-center justify-center rounded-full px-5 py-3 text-sm font-semibold"
                >
                  Close Preview
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
