import { Link } from 'react-router-dom'
import { site } from '../data/site'

type LogoProps = {
  className?: string
}

/**
 * Logo placeholder: a white "Z" monogram plus wordmark. Swap the SVG for the
 * real brand asset when it lands — the surrounding layout will not change.
 */
export default function Logo({ className = '' }: LogoProps) {
  return (
    <Link
      to="/"
      className={`group inline-flex items-center gap-3 rounded-xl ${className}`}
      aria-label={`${site.name} — home`}
    >
      <span
        aria-hidden="true"
        className="relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-xl bg-white shadow-lg shadow-white/5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:shadow-white/10"
      >
        <svg viewBox="0 0 24 24" className="size-5 text-black" fill="none" aria-hidden="true">
          <path
            d="M6.5 6.5h11L7 17.5h11"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-extrabold tracking-tight text-white">
          Zodnik
        </span>
        <span className="mt-1 text-[0.625rem] font-semibold tracking-[0.24em] text-gray-500 uppercase">
          Solutions
        </span>
      </span>
    </Link>
  )
}
