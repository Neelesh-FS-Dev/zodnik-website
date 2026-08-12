import type { ReactNode } from 'react'

type PageHeroProps = {
  eyebrow: string
  title: string
  /** Rendered after the title in muted gray, on its own line. */
  highlight?: string
  description?: string
  children?: ReactNode
}

/** Shared masthead for the inner pages, so they share one visual signature. */
export default function PageHero({
  eyebrow,
  title,
  highlight,
  description,
  children,
}: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden pt-16 pb-16 sm:pt-24 sm:pb-20">
      <div className="container-page">
        <div className="max-w-3xl animate-fade-up">
          <p className="inline-flex items-center gap-2 rounded-full glass-panel px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-gray-300 uppercase">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-white" />
            {eyebrow}
          </p>
          <h1 className="mt-6 text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
            {title}
            {highlight && (
              <>
                <br />
                <span className="text-gray-500">{highlight}</span>
              </>
            )}
          </h1>
          {description && (
            <p className="mt-6 text-lg leading-relaxed text-gray-400">{description}</p>
          )}
          {children}
        </div>
      </div>
    </section>
  )
}
