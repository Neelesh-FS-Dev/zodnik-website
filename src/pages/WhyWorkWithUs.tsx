import CTASection from '../components/CTASection'
import GlassCard from '../components/GlassCard'
import PageHero from '../components/PageHero'
import { BoltIcon, CycleIcon, FilterIcon } from '../components/Icons'

const differentiators = [
  {
    icon: CycleIcon,
    title: 'End to end recruitment life cycle',
    body: 'We partner with you across the full cycle — JD creation, sourcing, screening, interviews, offer and on boarding — so nothing is dropped in the hand-offs.',
  },
  {
    icon: FilterIcon,
    title: 'Technology based filters',
    body: 'Our filters screen thousands of applications against the brief, surfacing the profiles that genuinely fit instead of the ones that applied first.',
  },
  {
    icon: BoltIcon,
    title: 'Faster turnaround',
    body: 'Combining technology with human intelligence cuts the time between an open role and the right person accepting it.',
  },
]

const audiences = [
  {
    label: 'For employers',
    points: [
      'A brief we take the time to understand before we source',
      'A shortlist filtered by technology and checked by people',
      'One team accountable from job description to on boarding',
    ],
  },
  {
    label: 'For candidates',
    points: [
      'Roles matched to where you want your career to go',
      'Honest guidance from recruiters who know the industry',
      'Full attention through interviews, offer and joining',
    ],
  },
]

export default function WhyWorkWithUs() {
  return (
    <>
      <PageHero
        eyebrow="Why work with us"
        title="Knowledge, experience"
        highlight="and commitment"
        description="Zodnik has the knowledge, experience, and commitment to serve all our clientele. Whether you are looking for a job or recruiting new employees for your company, our expert team members will offer you their full attention and guidance so that you can make the most out of our services."
      />

      <section aria-labelledby="differentiators-heading" className="container-page pb-4">
        <h2 id="differentiators-heading" className="sr-only">
          What sets Zodnik apart
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {differentiators.map((item, index) => (
            <GlassCard key={item.title} className="flex flex-col p-8">
              <div className="flex items-center justify-between">
                <span className="grid size-12 place-items-center rounded-xl border border-white/10 bg-white/5 text-white transition-colors duration-300 group-hover:border-white/25 group-hover:text-white">
                  <item.icon className="size-6" />
                </span>
                <span
                  aria-hidden="true"
                  className="font-display text-3xl font-extrabold text-white/10 transition-colors duration-300 group-hover:text-white/20"
                >
                  0{index + 1}
                </span>
              </div>
              <h3 className="mt-6 text-lg">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-400">{item.body}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      <section aria-labelledby="audiences-heading" className="container-page py-16 sm:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-gray-400 uppercase">
            Both sides of the table
          </p>
          <h2 id="audiences-heading" className="mt-4 text-3xl sm:text-4xl">
            Whether you are <span className="text-gray-500">hiring or being hired</span>
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {audiences.map((audience) => (
            <GlassCard key={audience.label} className="p-8">
              <h3 className="text-sm font-semibold tracking-[0.16em] text-gray-400 uppercase">
                {audience.label}
              </h3>
              <ul className="mt-6 space-y-4">
                {audience.points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-white"
                    />
                    <span className="text-sm leading-relaxed text-gray-300">{point}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          ))}
        </div>
      </section>

      <CTASection
        title="Make the most out of our services."
        description="Tell us what you need and our expert team will give it their full attention."
      />
    </>
  )
}
