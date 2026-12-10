import { ArrowRight, Clock, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Reveal } from '../components/Reveal'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { useUI } from '../context/UIContext'
import { site } from '../data/site'
import {
  callStore,
  directionsUnavailable,
  openDirections,
  phoneUnavailable,
} from '../lib/actions'

const notes = [
  {
    title: 'Check the hours',
    copy: 'Store timings are listed here — message ahead if you are travelling for a specific piece.',
  },
  {
    title: 'Ask before you visit',
    copy: 'Send a photo or a description on WhatsApp and we will let you know what is in the showroom.',
  },
  {
    title: 'See it in daylight',
    copy: 'Colour and cloth read differently in person. Come in to compare before you decide.',
  },
]

export function VisitPage() {
  const { showNotice } = useUI()

  return (
    <>
      <section className="container-x pt-14 md:pt-20">
        <nav aria-label="Breadcrumb" className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-stone">
          <ol className="flex items-center gap-2">
            <li><Link to="/" className="transition-colors hover:text-ink">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-ink">Visit Us</li>
          </ol>
        </nav>

        <div className="mt-10 grid gap-8 md:grid-cols-[1.3fr_1fr] md:items-end">
          <div>
            <p className="eyebrow flex items-center gap-3 text-bronze-deep">
              <span className="rule" aria-hidden="true" />
              Visit the showroom
            </p>
            <h1 className="mt-5 text-[clamp(2.9rem,5.6vw,5.2rem)] leading-[0.97] tracking-[-0.015em]">
              Come in and see
              <br />
              the cloth <em className="italic text-bronze-deep">in person</em>.
            </h1>
          </div>
          <p className="max-w-md text-pretty text-sm leading-relaxed text-stone md:justify-self-end">
            The showroom is the best place to compare colour, cloth and fit. Here is
            everything you need to plan a visit — or enquire before you come.
          </p>
        </div>
      </section>

      <section className="container-x grid gap-10 py-14 md:py-20 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <Reveal>
          <div className="border border-line bg-cream/50">
            <div className="space-y-8 p-8 md:p-10">
              <div>
                <p className="eyebrow text-bronze-deep">The store</p>
                <address className="mt-3 flex items-start gap-3 not-italic leading-relaxed text-ink">
                  <MapPin className="mt-1 size-4 shrink-0 text-bronze" aria-hidden="true" />
                  <span>
                    {site.addressLines[0]}
                    <br />
                    {site.addressLines[1]}
                  </span>
                </address>
              </div>

              <div className="grid gap-6 border-t border-line pt-8 sm:grid-cols-2">
                <div>
                  <p className="field-label flex items-center gap-2">
                    <Clock className="size-3.5 text-bronze" aria-hidden="true" />
                    Hours
                  </p>
                  <p className="text-sm leading-relaxed text-stone">{site.hours}</p>
                </div>
                <div>
                  <p className="field-label flex items-center gap-2">
                    <Phone className="size-3.5 text-bronze" aria-hidden="true" />
                    Phone
                  </p>
                  <button
                    type="button"
                    onClick={() => callStore(() => showNotice(phoneUnavailable))}
                    className="text-link text-sm"
                  >
                    {site.phoneDisplay}
                  </button>
                </div>
                <div className="sm:col-span-2">
                  <p className="field-label flex items-center gap-2">
                    <Mail className="size-3.5 text-bronze" aria-hidden="true" />
                    Email
                  </p>
                  <a href={`mailto:${site.email}`} className="text-link break-all text-sm">
                    {site.email}
                  </a>
                </div>
              </div>

              <div className="flex flex-col gap-3 border-t border-line pt-8">
                <WhatsAppButton
                  message="Hello Rohilla Cloth House — I would like to plan a visit to the store."
                  className="btn btn-primary w-full"
                />
                <button
                  type="button"
                  onClick={() => openDirections(() => showNotice(directionsUnavailable))}
                  className="btn btn-outline w-full"
                >
                  Get directions
                </button>
              </div>

              <p className="text-[0.72rem] leading-relaxed text-stone">
                Store details shown are editable placeholders for this demonstration
                and can be updated before launch.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="media aspect-[4/5] lg:aspect-auto lg:h-full lg:min-h-[560px]">
            <img
              src="/images/store-interior.jpg"
              alt="The showroom interior — rails of silk sarees, kurtas and folded fabrics in warm light"
              fetchPriority="high"
              className="object-cover"
            />
          </div>
        </Reveal>
      </section>

      <section className="border-y border-line bg-cream/60">
        <div className="container-x py-16 md:py-20">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-3xl leading-tight md:text-4xl">Before you visit</h2>
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-stone">
                A little planning helps
              </p>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-10 border-t border-line pt-10 md:grid-cols-3 md:gap-0">
            {notes.map((note, index) => (
              <Reveal
                key={note.title}
                delay={index * 0.07}
                className="md:border-l md:border-line md:px-10 md:first:border-l-0 md:first:pl-0"
              >
                <p className="text-[0.65rem] font-bold tracking-[0.22em] text-bronze-deep">
                  0{index + 1}
                </p>
                <h3 className="mt-3 font-serif text-xl">{note.title}</h3>
                <p className="mt-2 max-w-[32ch] text-sm leading-relaxed text-stone">{note.copy}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-20 text-center md:py-24">
        <Reveal>
          <p className="eyebrow text-bronze-deep">Your next favourite look</p>
          <h2 className="mx-auto mt-5 max-w-3xl text-3xl leading-[1.05] md:text-5xl">
            Start with a <em className="italic text-bronze-deep">visit</em>.
          </h2>
          <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-stone">
            Browse the collections online, then come in and let the cloth decide.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link to="/collections" className="btn btn-primary">
              Explore collections
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
            <WhatsAppButton
              message="Hello Rohilla Cloth House — I would like to enquire before visiting."
              className="btn btn-outline"
            />
          </div>
        </Reveal>
      </section>
    </>
  )
}
