import type { ReactNode } from 'react'

type GlassCardProps = {
  children: ReactNode
  className?: string
  /** Adds lift, border-glow and a soft accent wash on hover. */
  interactive?: boolean
}

/**
 * The site's card primitive: translucent surface, blurred backdrop, hairline
 * border. Every card on the site is built from this so they stay consistent.
 */
export default function GlassCard({
  children,
  className = '',
  interactive = true,
}: GlassCardProps) {
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl glass-panel transition-all duration-300 ${
        interactive
          ? 'hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.07] hover:shadow-2xl hover:shadow-white/10'
          : ''
      } ${className}`}
    >
      {interactive && (
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px bg-white opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      )}
      {children}
    </div>
  )
}
