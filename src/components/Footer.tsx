import { Link } from 'react-router-dom'
import Logo from './Logo'
import { FacebookIcon, MailIcon, PinIcon } from './Icons'
import { navLinks, services, site } from '../data/site'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative mt-24 border-t border-white/10 bg-night-950/60">
      {/* Hairline along the top edge. */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-white/20" />

      <div className="container-page py-14 sm:py-16">
        {/* Two columns from the smallest screen up, so the footer never
            becomes one long stack on mobile. */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:gap-x-8 md:gap-12 lg:grid-cols-12">
          <div className="col-span-2 md:col-span-2 lg:col-span-5">
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-gray-400">
              A young and vibrant Human Resources company specialising in talent solutions —
              connecting great people with great opportunities.
            </p>
            <a
              href={site.facebook}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-6 inline-flex size-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-300 transition-all duration-300 hover:scale-105 hover:border-white/30 hover:text-white"
            >
              <FacebookIcon className="size-5" />
              <span className="sr-only">Zodnik Solutions on Facebook</span>
            </a>
          </div>

          <nav className="lg:col-span-2" aria-label="Footer">
            <h2 className="text-xs font-semibold tracking-[0.2em] text-gray-500 uppercase">
              Explore
            </h2>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-gray-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold tracking-[0.2em] text-gray-500 uppercase">
              Get in touch
            </h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="group flex items-start gap-3 text-gray-400 transition-colors hover:text-white"
                >
                  <MailIcon className="mt-0.5 size-5 shrink-0 text-white" />
                  <span>{site.email}</span>
                </a>
              </li>
              <li>
                <address className="flex items-start gap-3 text-gray-400 not-italic">
                  <PinIcon className="mt-0.5 size-5 shrink-0 text-white" />
                  <span>{site.location}</span>
                </address>
              </li>
            </ul>
          </div>

          {/* Its own cell, so mobile gets an even 2x2 block under the brand
              instead of one very tall column. */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold tracking-[0.2em] text-gray-500 uppercase">
              Services
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-gray-400">
              {services.map((service) => (
                <li key={service.title}>{service.title}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-gray-500">
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="text-xs text-gray-500">{site.tagline}</p>
        </div>
      </div>
    </footer>
  )
}
