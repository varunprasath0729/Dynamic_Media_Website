import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { WhatsAppIcon } from './SocialIcons'
import { buildWhatsAppUrl } from '../config/site'

export default function FloatingWidgets() {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const waUrl = buildWhatsAppUrl(
    'Hello Dynamic Media, I would like to enquire about your digital marketing services.'
  )

  const handleTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            transition={{ duration: 0.2 }}
            onClick={handleTop}
            aria-label="Back to top"
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-[#0B1F3A] shadow-lg transition-all hover:-translate-y-0.5 hover:border-[#2563EB]/40 hover:text-[#2563EB]"
          >
            <ArrowUp className="h-5 w-5" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>

      <div className="relative">
        <span
          className="animate-wa-pulse pointer-events-none absolute inset-0 rounded-full bg-[#2563EB]/40"
          aria-hidden="true"
        />
        <a
          href={waUrl || '#contact'}
          {...(waUrl ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          aria-label={waUrl ? 'Chat with Dynamic Media on WhatsApp' : 'Contact Dynamic Media via WhatsApp form'}
          className="btn-primary relative inline-flex items-center gap-2.5 rounded-full px-4 py-3 text-sm font-semibold"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/20 text-white">
            <WhatsAppIcon className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="hidden sm:inline">WhatsApp Us</span>
        </a>
      </div>
    </div>
  )
}
