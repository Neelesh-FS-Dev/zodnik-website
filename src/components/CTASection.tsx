import { Link } from 'react-router-dom'
import { ArrowRightIcon, MailIcon } from './Icons'
import { site } from '../data/site'

type CTASectionProps = {
  title?: string
  description?: string
}

/** Closing call-to-action band, reused at the foot of every page. */
export default function CTASection({
  title = 'Let’s find your next great hire.',
  description = 'Tell us what you are hiring for — or what you are looking for next. Our team will take it from there.',
}: CTASectionProps) {
  return (
    <section className="container-page py-16 sm:py-24">
      <div className="relative isolate overflow-hidden rounded-3xl glass-panel px-6 py-14 text-center sm:px-12 sm:py-16">
        <h2 className="text-3xl sm:text-4xl">{title}</h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-gray-400 sm:text-lg">
          {description}
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/contact-us"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-white hover:bg-gray-200 px-7 py-3.5 text-sm font-semibold text-black shadow-lg shadow-white/5 transition-all duration-300 hover:scale-[1.03] hover:shadow-white/10 sm:w-auto"
          >
            Get in Touch
            <ArrowRightIcon className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
          <a
            href={`mailto:${site.email}`}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-white/30 hover:bg-white/10 sm:w-auto"
          >
            <MailIcon className="size-4" />
            {site.email}
          </a>
        </div>
      </div>
    </section>
  )
}
