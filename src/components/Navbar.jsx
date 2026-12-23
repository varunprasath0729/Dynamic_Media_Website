import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { ArrowRight, Menu, X } from 'lucide-react'
import BrandLogo from './BrandLogo'
import { navLinks } from '../data/content'

export default function Navbar({ onGetStarted }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeHref, setActiveHref] = useState('#home')

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)

      const scrollPos = window.scrollY + 150
      let current = '#home'
      for (const link of navLinks) {
        const el = document.querySelector(link.href)
        if (el && el.offsetTop <= scrollPos) {
          current = link.href
        }
      }
      setActiveHref(current)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  const handleLinkClick = (href) => {
    setMobileOpen(false)
    setActiveHref(href)
  }

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-[#0B1536]/95 shadow-[0_14px_34px_-16px_rgba(7,16,41,0.55)] backdrop-blur-xl'
          : 'border-b border-white/[0.06] bg-[#0B1536]'
      }`}
    >
      {/* Subtle scroll progress bar in brand yellow/violet gradient */}
      <motion.div
        style={{ scaleX }}
        className="h-[3px] origin-left bg-gradient-to-r from-[#FFD43B] via-[#38BDF8] to-[#9333EA]"
        aria-hidden="true"
      />

      <div className="mx-auto flex h-[4.75rem] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={() => handleLinkClick('#home')}
          className="rounded-xl focus-visible:outline-offset-4"
          aria-label="Dynamic Media Home"
        >
          <BrandLogo variant="nav" />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {navLinks.map((link) => {
            const isActive = activeHref === link.href
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleLinkClick(link.href)}
                className={`relative px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive ? 'text-[#FFD43B]' : 'text-slate-200 hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-yellow-underline"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute bottom-0.5 left-3.5 right-3.5 h-[2.5px] rounded-full bg-[#FFD43B]"
                    aria-hidden="true"
                  />
                )}
              </a>
            )
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              onGetStarted?.()
            }}
            className="btn-gold inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-bold"
          >
            Get Started
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition-colors hover:border-[#FFD43B]/60 hover:text-[#FFD43B] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/10 bg-[#0B1536] lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-5 sm:px-6">
              {navLinks.map((link) => {
                const isActive = activeHref === link.href
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => handleLinkClick(link.href)}
                    className={`rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-white/10 text-[#FFD43B]'
                        : 'text-slate-200 hover:bg-white/[0.06] hover:text-white'
                    }`}
                  >
                    {link.label}
                  </a>
                )
              })}
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  setMobileOpen(false)
                  onGetStarted?.()
                }}
                className="btn-gold mt-3 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-bold"
              >
                Get Started
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
