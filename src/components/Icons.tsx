/**
 * Inline SVG icons — no icon dependency, so the bundle stays small and every
 * icon inherits `currentColor` from its container.
 */

type IconProps = {
  className?: string
}

function stroke(className = 'size-5') {
  return {
    className,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  }
}

export function MenuIcon({ className }: IconProps) {
  return (
    <svg {...stroke(className)} strokeWidth={2}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
}

export function CloseIcon({ className }: IconProps) {
  return (
    <svg {...stroke(className)} strokeWidth={2}>
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  )
}

export function ArrowRightIcon({ className = 'size-5' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path d="M10.7 4.3a1 1 0 0 0-1.4 1.4L12.6 9H4a1 1 0 1 0 0 2h8.6l-3.3 3.3a1 1 0 0 0 1.4 1.4l5-5a1 1 0 0 0 0-1.4l-5-5Z" />
    </svg>
  )
}

export function MailIcon({ className }: IconProps) {
  return (
    <svg {...stroke(className)}>
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
      <path d="m3.5 6.5 7.3 5.4a2 2 0 0 0 2.4 0l7.3-5.4" />
    </svg>
  )
}

export function PinIcon({ className }: IconProps) {
  return (
    <svg {...stroke(className)}>
      <path d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  )
}

export function FacebookIcon({ className = 'size-5' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.9h2.54V9.85c0-2.52 1.49-3.91 3.77-3.91 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.45 2.9h-2.33V22c4.78-.76 8.44-4.92 8.44-9.94Z" />
    </svg>
  )
}

export function UsersIcon({ className }: IconProps) {
  return (
    <svg {...stroke(className)}>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M2.8 20a6.2 6.2 0 0 1 12.4 0" />
      <path d="M16.2 5.2a3.2 3.2 0 0 1 0 6.1M17.5 14.4A6.2 6.2 0 0 1 21.6 20" />
    </svg>
  )
}

export function SparkIcon({ className }: IconProps) {
  return (
    <svg {...stroke(className)}>
      <path d="M12 2.8 13.9 9l6.2 1.9-6.2 1.9L12 19l-1.9-6.2L3.9 10.9 10.1 9 12 2.8Z" />
      <path d="M18.8 3v3.4M20.5 4.7h-3.4M5.2 17v2.6M6.5 18.3H3.9" />
    </svg>
  )
}

export function CycleIcon({ className }: IconProps) {
  return (
    <svg {...stroke(className)}>
      <path d="M3.6 12a8.4 8.4 0 0 1 14.3-6" />
      <path d="M20.4 12a8.4 8.4 0 0 1-14.3 6" />
      <path d="M18.4 2.6V6h-3.4M5.6 21.4V18H9" />
    </svg>
  )
}

export function FilterIcon({ className }: IconProps) {
  return (
    <svg {...stroke(className)}>
      <path d="M3.5 5.5h17l-6.6 7.6V20l-3.8-2.2v-4.7L3.5 5.5Z" />
    </svg>
  )
}

export function BoltIcon({ className }: IconProps) {
  return (
    <svg {...stroke(className)}>
      <path d="M3.75 13.5 14.25 2.25 12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" />
    </svg>
  )
}

export function SearchIcon({ className }: IconProps) {
  return (
    <svg {...stroke(className)}>
      <circle cx="11" cy="11" r="6.6" />
      <path d="m16 16 4.5 4.5" />
    </svg>
  )
}

export function BriefcaseIcon({ className }: IconProps) {
  return (
    <svg {...stroke(className)}>
      <rect x="2.6" y="7" width="18.8" height="13" rx="2.4" />
      <path d="M8.6 7V5.6A2 2 0 0 1 10.6 3.6h2.8a2 2 0 0 1 2 2V7M2.6 12.4h18.8" />
    </svg>
  )
}

export function CheckIcon({ className = 'size-5' }: IconProps) {
  return (
    <svg {...stroke(className)} strokeWidth={2.2}>
      <path d="m4.5 12.5 4.8 4.8L19.5 7" />
    </svg>
  )
}
