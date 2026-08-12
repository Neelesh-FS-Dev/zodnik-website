import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Logo from './Logo'
import { ArrowRightIcon, CloseIcon, MailIcon, MenuIcon } from './Icons'
import { navLinks, site } from '../data/site'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const burgerRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  // Collapse the drawer whenever navigation happens.
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  // The bar only turns translucent-and-blurred once the page has moved.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // While the drawer is open: lock the page behind it, close on Escape, and
  // hold focus inside it.
  useEffect(() => {
    if (!open) return

    // Copied out of the ref so the cleanup does not read a stale `.current`.
    const burger = burgerRef.current
    closeRef.current?.focus({ preventScroll: true })
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      // Send focus back to the control that opened the drawer.
      burger?.focus({ preventScroll: true })
    }
  }, [open])

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-colors duration-300 ${
          scrolled
            ? 'border-b border-white/10 bg-black/70 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <nav className="container-page" aria-label="Main">
          <div className="flex h-18 items-center justify-between gap-4">
            <Logo />

            <ul className="hidden items-center gap-1 lg:flex">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) =>
                      `relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                        isActive ? 'text-white' : 'text-gray-400 hover:bg-white/5 hover:text-white'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {link.label}
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="absolute inset-x-4 -bottom-px h-px bg-white"
                          />
                        )}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>

            <Link
              to="/contact-us"
              className="group hidden items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black transition-all duration-300 hover:scale-[1.03] hover:bg-gray-200 lg:inline-flex"
            >
              Partner With Us
              <ArrowRightIcon className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>

            <button
              ref={burgerRef}
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex size-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-300 transition-colors hover:border-white/25 hover:text-white lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-drawer"
              aria-label="Open main menu"
            >
              <MenuIcon className="size-5" />
            </button>
          </div>
        </nav>
      </header>

      {/* Off-canvas drawer — slides in from the right on small screens. */}
      <div
        className={`fixed inset-0 z-60 lg:hidden ${open ? '' : 'pointer-events-none'}`}
        inert={!open}
      >
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <div
          id="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Main menu"
          className={`absolute inset-y-0 right-0 flex w-80 max-w-[85vw] flex-col border-l border-white/10 bg-black transition-transform duration-300 ease-out ${
            open ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex h-18 shrink-0 items-center justify-between border-b border-white/10 px-5">
            <span className="text-xs font-semibold tracking-[0.2em] text-gray-500 uppercase">
              Menu
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex size-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-300 transition-colors hover:border-white/25 hover:text-white"
              aria-label="Close main menu"
            >
              <CloseIcon className="size-5" />
            </button>
          </div>

          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-6">
            <ul className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) =>
                      `block rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                        isActive
                          ? 'border border-white/10 bg-white/5 text-white'
                          : 'text-gray-400 hover:bg-white/5 hover:text-white'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="shrink-0 border-t border-white/10 px-5 py-6">
            <Link
              to="/contact-us"
              className="flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-base font-semibold text-black transition-colors hover:bg-gray-200"
            >
              Partner With Us
              <ArrowRightIcon className="size-4" />
            </Link>
            <a
              href={`mailto:${site.email}`}
              className="mt-4 flex items-center justify-center gap-2 text-sm text-gray-400 transition-colors hover:text-white"
            >
              <MailIcon className="size-4" />
              {site.email}
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
