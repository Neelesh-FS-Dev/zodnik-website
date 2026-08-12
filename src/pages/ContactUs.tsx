import ContactForm from '../components/ContactForm'
import GlassCard from '../components/GlassCard'
import { FacebookIcon, MailIcon, PinIcon } from '../components/Icons'
import { site } from '../data/site'

export default function ContactUs() {
  return (
    <section className="relative isolate overflow-hidden pt-16 pb-8 sm:pt-24">
      <div className="container-page">
        <div className="max-w-3xl animate-fade-up">
          <p className="inline-flex items-center gap-2 rounded-full glass-panel px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-gray-300 uppercase">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-white" />
            Contact
          </p>
          <h1 className="mt-6 text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
            <span className="text-gray-500">Contact Us</span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-gray-400">
            Get in touch to learn more about how our career experts can help you. Whatever it is you
            need, we’re here for you.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-12 lg:gap-8">
          <GlassCard interactive={false} className="p-7 sm:p-9 lg:col-span-7">
            <h2 className="text-xl">Send us a message</h2>
            <p className="mt-2 text-sm text-gray-400">
              Fields marked <span className="text-white">*</span> are required.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </GlassCard>

          <div className="space-y-6 lg:col-span-5">
            <GlassCard interactive={false} className="p-7 sm:p-9">
              <h2 className="text-xl">Reach us directly</h2>

              <ul className="mt-7 space-y-6">
                <li>
                  <a href={`mailto:${site.email}`} className="group flex items-start gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5 text-white transition-colors duration-300 group-hover:border-white/25 group-hover:text-white">
                      <MailIcon className="size-5" />
                    </span>
                    <span>
                      <span className="block text-xs font-semibold tracking-[0.16em] text-gray-500 uppercase">
                        Email
                      </span>
                      <span className="mt-1 block text-sm text-gray-200 transition-colors group-hover:text-white">
                        {site.email}
                      </span>
                    </span>
                  </a>
                </li>

                <li className="flex items-start gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5 text-white">
                    <PinIcon className="size-5" />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold tracking-[0.16em] text-gray-500 uppercase">
                      Location
                    </span>
                    <address className="mt-1 block text-sm text-gray-200 not-italic">
                      {site.location}
                    </address>
                  </span>
                </li>

                <li>
                  <a
                    href={site.facebook}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex items-start gap-4"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5 text-white transition-colors duration-300 group-hover:border-white/25 group-hover:text-white">
                      <FacebookIcon className="size-5" />
                    </span>
                    <span>
                      <span className="block text-xs font-semibold tracking-[0.16em] text-gray-500 uppercase">
                        Social
                      </span>
                      <span className="mt-1 block text-sm text-gray-200 transition-colors group-hover:text-white">
                        Facebook
                      </span>
                    </span>
                  </a>
                </li>
              </ul>
            </GlassCard>

            <GlassCard interactive={false} className="p-7 sm:p-9">
              <h2 className="text-base">Who gets in touch with us</h2>
              <ul className="mt-5 space-y-3 text-sm text-gray-400">
                <li className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-white"
                  />
                  Employers hiring for permanent, leadership or turnkey mandates
                </li>
                <li className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-white"
                  />
                  Candidates looking for their next opportunity
                </li>
                <li className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-white"
                  />
                  Partners who want to work alongside our team
                </li>
              </ul>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  )
}
