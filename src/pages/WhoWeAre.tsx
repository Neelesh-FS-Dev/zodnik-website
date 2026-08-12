import CTASection from '../components/CTASection'
import GlassCard from '../components/GlassCard'
import PageHero from '../components/PageHero'
import { SparkIcon, UsersIcon } from '../components/Icons'
import { services } from '../data/site'

const pillars = [
  {
    icon: UsersIcon,
    title: 'We connect great people with great opportunities',
    body: 'Every mandate is a two-sided match. We look after the candidate’s ambitions as carefully as the client’s brief, because a placement only counts if it lasts.',
  },
  {
    icon: SparkIcon,
    title: 'The right blend of technology and human intelligence',
    body: 'Technology reads at a scale no team can, and our recruiters bring the judgement that no filter has. Together they help you find a perfect match.',
  },
]

export default function WhoWeAre() {
  return (
    <>
      <PageHero
        eyebrow="Who we are"
        title="Recruitment led by"
        highlight="industry veterans"
        description="Zodnik is founded by industry veterans who come with rich experience in end to end recruitment."
      />

      <section aria-labelledby="pillars-heading" className="container-page pb-4">
        <h2 id="pillars-heading" className="sr-only">
          What we stand for
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {pillars.map((pillar) => (
            <GlassCard key={pillar.title} className="p-8">
              <span className="grid size-12 place-items-center rounded-xl border border-white/10 bg-white/5 text-white transition-colors duration-300 group-hover:border-white/25 group-hover:text-white">
                <pillar.icon className="size-6" />
              </span>
              <h3 className="mt-6 text-xl">{pillar.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-400">{pillar.body}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      <section aria-labelledby="story-heading" className="container-page py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.2em] text-gray-400 uppercase">
              Our story
            </p>
            <h2 id="story-heading" className="mt-4 text-3xl sm:text-4xl">
              Young and vibrant, with <span className="text-gray-500">experience behind it</span>
            </h2>
          </div>

          <div className="space-y-5 text-base leading-relaxed text-gray-400 lg:col-span-7">
            <p>
              Zodnik is a young and vibrant Human Resources company that specialises in talent
              solutions. That energy sits on top of something older: founders who have run end to
              end recruitment for years and know exactly where a hiring process tends to stall.
            </p>
            <p>
              From our base in Pune, Maharashtra, we work with clients across industries on
              permanent staffing, executive search and turnkey recruitment assignments — the whole
              cycle, or the part of it you need covered.
            </p>

            <ul className="grid gap-3 pt-2 sm:grid-cols-3">
              {services.map((service) => (
                <li
                  key={service.title}
                  className="rounded-xl border border-white/10 bg-white/5 px-4 py-4 text-sm font-medium text-gray-200"
                >
                  {service.title}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CTASection
        title="Work with a team that has done this before."
        description="Whether you are building a team or looking for your next role, we would like to hear from you."
      />
    </>
  )
}
