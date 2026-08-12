/**
 * Single source of truth for the company details that appear across the site.
 * Keeping them here means the navbar, footer and contact page can never drift.
 */

export const site = {
  name: 'Zodnik Solutions',
  shortName: 'Zodnik',
  tagline: 'Sourcing & Placing Top Talent',
  email: 'info@zodnik.in',
  location: 'Pune, Maharashtra, India',
  facebook: 'https://www.facebook.com/Zodnik/',
} as const

export type NavLink = {
  label: string
  to: string
}

export const navLinks: NavLink[] = [
  { label: 'Home', to: '/' },
  { label: 'Who We Are', to: '/who-we-are' },
  { label: 'Why Work With Us', to: '/why-work-with-us' },
  { label: 'Contact Us', to: '/contact-us' },
]

export type Service = {
  title: string
  description: string
}

export const services: Service[] = [
  {
    title: 'Permanent Staffing',
    description:
      'Full-time hires matched to your role, your team and the way your business actually works — screened end to end before they reach your inbox.',
  },
  {
    title: 'Executive Search',
    description:
      'Discreet, research-led searches for leadership and niche mandates, drawing on our founders’ deep industry networks.',
  },
  {
    title: 'Turnkey Recruitment Assignments',
    description:
      'Hand us the whole mandate. We own the hiring cycle from job description to on boarding and report back at every stage.',
  },
]
