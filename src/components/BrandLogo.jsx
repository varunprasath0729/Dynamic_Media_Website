import dmMark from '../assets/dm-logo-mark.png'
import dmFullLight from '../assets/dm-logo-full-light.png'

export default function BrandLogo({ variant = 'nav', size = 'md' }) {
  // Footer uses the crisp white + gold DM lockup directly on the deep navy footer
  if (variant === 'footer' || variant === 'light') {
    return (
      <span className="inline-flex items-center">
        <img
          src={dmFullLight}
          alt="Dynamic Media"
          className="h-16 w-auto object-contain sm:h-20"
        />
      </span>
    )
  }

  // Light navbar uses the user's original dark-navy + gold DM monogram with smooth float
  const markSize = size === 'sm' ? 'h-9 w-9' : 'h-10 w-10 sm:h-11 sm:w-11'
  const textSize = size === 'sm' ? 'text-lg' : 'text-xl'

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span className="animate-float-sm inline-flex shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-white p-1.5 shadow-[0_8px_20px_-8px_rgba(37,99,235,0.35)]">
        <img
          src={dmMark}
          alt="Dynamic Media logo mark"
          className={`${markSize} object-contain`}
        />
      </span>
      <span
        className={`font-display ${textSize} font-bold tracking-tight text-[#0B1F3A]`}
      >
        Dynamic<span className="text-[#2563EB]">.</span>Media
      </span>
    </span>
  )
}
