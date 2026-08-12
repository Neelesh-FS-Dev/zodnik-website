import { Link } from 'react-router-dom'
import { ArrowRightIcon } from '../components/Icons'

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <p className="font-display text-6xl font-extrabold text-gray-500">404</p>
        <h1 className="mt-6 text-3xl sm:text-4xl">This page could not be found</h1>
        <p className="mt-4 max-w-md text-gray-400">
          The link may be out of date. Head back to the homepage, or get in touch and we will point
          you the right way.
        </p>
        <Link
          to="/"
          className="group mt-9 inline-flex items-center gap-2 rounded-full bg-white hover:bg-gray-200 px-7 py-3.5 text-sm font-semibold text-black transition-all duration-300 hover:scale-[1.03]"
        >
          Back to home
          <ArrowRightIcon className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </section>
  )
}
