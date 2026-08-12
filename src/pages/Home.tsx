import { Link } from 'react-router-dom'
import CTASection from '../components/CTASection'
import GlassCard from '../components/GlassCard'
import {
  ArrowRightIcon,
  BriefcaseIcon,
  CheckIcon,
  CycleIcon,
  MailIcon,
  PinIcon,
  SearchIcon,
  SparkIcon,
} from '../components/Icons'
import { services, site } from '../data/site'

const serviceIcons = [BriefcaseIcon, SearchIcon, CycleIcon]

const pipeline = [
  { stage: 'Job description created', detail: 'Aligned with your team', done: true },
  { stage: 'Sourced', detail: '1,240 profiles', done: true },
  { stage: 'Technology filtered', detail: '86 matched the brief', done: true },
  { stage: 'Human shortlist', detail: '12 interview-ready', done: false },
  { stage: 'Offer & on boarding', detail: 'Supported end to end', done: false },
]

const highlights = [
  'End to end recruitment, from JD creation to on boarding',
  'Technology based filters that screen thousands of applications',
  'Faster turnaround from technology plus human intelligence',
]

export default function Home() {
  return (
    <>
      {/* ---------------------------------------------------------------- Hero */}
      {/* Fills the first screen exactly — 100svh minus the h-18 navbar — so the
          next section never peeks above the fold. */}
      <section className="relative isolate flex min-h-[calc(100svh-4.5rem)] items-center overflow-hidden py-12 sm:py-16">
        <div className="container-page">
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
            <div className="animate-fade-up">
              <p className="inline-flex items-center gap-2 rounded-full glass-panel px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-gray-300 uppercase">
                <PinIcon className="size-3.5 text-white" />
                {site.location}
              </p>

              <h1 className="mt-6 text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">
                Zodnik
                <br />
                <span className="text-gray-500">Solutions</span>
              </h1>

              <p className="mt-6 font-display text-xl font-semibold text-gray-200 sm:text-2xl">
                Sourcing &amp; Placing Top Talent
              </p>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-gray-400 sm:text-lg">
                Zodnik is a young and vibrant Human Resources Company, which specializes in Talent
                Solutions. We offer Permanent Staffing, Executive Search &amp; Turnkey Recruitment
                Assignments.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/contact-us"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-gray-200 px-7 py-3.5 text-sm font-semibold text-black shadow-lg shadow-white/5 transition-all duration-300 hover:scale-[1.03] hover:shadow-white/10"
                >
                  Partner With Us
                  <ArrowRightIcon className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
                <Link
                  to="/who-we-are"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-white/30 hover:bg-white/10"
                >
                  Who We Are
                </Link>
              </div>

              <a
                href={`mailto:${site.email}`}
                className="mt-8 inline-flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-white"
              >
                <MailIcon className="size-4 text-white" />
                {site.email}
              </a>
            </div>

            {/* Illustrative snapshot of a live mandate — no real client data. */}
            <div className="animate-fade-up lg:justify-self-end [animation-delay:150ms]">
              {/* Full-bleed between md and lg, where the hero is still stacked. */}
              <GlassCard
                interactive={false}
                className="w-full max-w-md p-6 sm:p-8 md:max-w-none lg:max-w-md"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.16em] text-gray-500 uppercase">
                      Live mandate
                    </p>
                    <p className="mt-1 font-display text-lg font-bold text-white">
                      Senior Backend Engineer
                    </p>
                  </div>
                  <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-white">
                    Day 6
                  </span>
                </div>

                <div
                  aria-hidden="true"
                  className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-white/10"
                >
                  <div className="h-full w-3/5 rounded-full bg-white" />
                </div>

                <ol className="mt-6 space-y-4">
                  {pipeline.map((step) => (
                    <li key={step.stage} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border ${
                          step.done
                            ? 'border-transparent bg-white text-black'
                            : 'border-white/15 bg-white/5 text-gray-500'
                        }`}
                      >
                        {step.done ? (
                          <CheckIcon className="size-3.5" />
                        ) : (
                          <span className="size-1.5 rounded-full bg-current" />
                        )}
                      </span>
                      <span>
                        <span className="block text-sm font-medium text-white">{step.stage}</span>
                        <span className="block text-xs text-gray-500">{step.detail}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </GlassCard>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ Services */}
      <section aria-labelledby="services-heading" className="container-page py-16 sm:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-gray-400 uppercase">
            What we do
          </p>
          <h2 id="services-heading" className="mt-4 text-3xl sm:text-4xl">
            Talent solutions, built around <span className="text-gray-500">how you hire</span>
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {services.map((service, index) => {
            const Icon = serviceIcons[index]
            return (
              <GlassCard key={service.title} className="p-7">
                <span className="grid size-12 place-items-center rounded-xl border border-white/10 bg-white/5 text-white transition-colors duration-300 group-hover:border-white/25 group-hover:text-white">
                  <Icon className="size-6" />
                </span>
                <h3 className="mt-6 text-lg">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-400">{service.description}</p>
              </GlassCard>
            )
          })}
        </div>
      </section>

      {/* ------------------------------------------------------------- Approach */}
      <section aria-labelledby="approach-heading" className="container-page py-16 sm:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-gray-400 uppercase">
              Our approach
            </p>
            <h2 id="approach-heading" className="mt-4 text-3xl sm:text-4xl">
              The right blend of <span className="text-gray-500">technology</span> and human
              intelligence
            </h2>
            <p className="mt-5 text-base leading-relaxed text-gray-400">
              At Zodnik we connect great people with great opportunities. Software does the heavy
              lifting across thousands of applications; our recruiters do the judgement that no
              filter can — so you meet a shortlist worth your time.
            </p>

            <ul className="mt-8 space-y-4">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-white text-black"
                  >
                    <CheckIcon className="size-3.5" />
                  </span>
                  <span className="text-sm leading-relaxed text-gray-300">{item}</span>
                </li>
              ))}
            </ul>

            <Link
              to="/why-work-with-us"
              className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white"
            >
              Why work with us
              <ArrowRightIcon className="size-4 text-white transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <GlassCard className="p-7">
              <SparkIcon className="size-7 text-white" />
              <h3 className="mt-5 text-base">Founded by industry veterans</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-400">
                Rich experience in end to end recruitment, applied to every mandate we take on.
              </p>
            </GlassCard>
            <GlassCard className="mt-0 p-7 sm:mt-8">
              <CycleIcon className="size-7 text-white" />
              <h3 className="mt-5 text-base">Faster turnaround</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-400">
                Technology and human judgement together shorten the distance between brief and
                offer.
              </p>
            </GlassCard>
            <GlassCard className="p-7">
              <SearchIcon className="size-7 text-white" />
              <h3 className="mt-5 text-base">Screened at scale</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-400">
                Technology based filters read thousands of applications so nothing good is missed.
              </p>
            </GlassCard>
            <GlassCard className="mt-0 p-7 sm:mt-8">
              <BriefcaseIcon className="size-7 text-white" />
              <h3 className="mt-5 text-base">A perfect match</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-400">
                Great people, great opportunities — matched on skills, and on fit.
              </p>
            </GlassCard>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}
