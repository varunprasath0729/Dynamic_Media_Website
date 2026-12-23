import dmMarkLight from '../assets/dm-logo-mark-light.png'
import dmFullLight from '../assets/dm-logo-full-light.png'

export default function BrandLogo({ variant = 'nav', size = 'md' }) {
  // Footer displays the full white + gold DM lockup on the midnight navy footer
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

  // Deep navy header pairs the crisp white + gold DM monogram with bold white typography
  const markSize = size === 'sm' ? 'h-8 w-8' : 'h-9 w-9 sm:h-10 sm:w-10'
  const textSize = size === 'sm' ? 'text-lg' : 'text-xl'

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span className="inline-flex shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 p-1.5 backdrop-blur-sm">
        <img
          src={dmMarkLight}
          alt="Dynamic Media logo mark"
          className={`${markSize} object-contain`}
        />
      </span>
      <span
        className={`font-display ${textSize} font-bold tracking-tight text-white`}
      >
        Dynamic<span className="text-[#FFD43B]">.</span>Media
      </span>
    </span>
  )
}
