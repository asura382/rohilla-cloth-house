import { MapPin, Phone } from 'lucide-react'
import { useUI } from '../../context/UIContext'
import { site } from '../../data/site'
import {
  callStore,
  directionsUnavailable,
  openDirections,
  phoneUnavailable,
} from '../../lib/actions'
import { Reveal } from '../Reveal'
import { WhatsAppButton } from '../WhatsAppButton'

export function StoreVisit() {
  const { showNotice } = useUI()

  return (
    <section className="bg-espresso text-ivory">
      <div className="grid lg:grid-cols-[1fr_1.05fr]">
        <div className="relative min-h-[380px] overflow-hidden sm:min-h-[480px] lg:min-h-[720px]">
          <img
            src="/images/store-interior.jpg"
            alt="The showroom interior — rails of silk sarees, kurtas and folded fabrics in warm light"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-espresso/55 via-transparent to-transparent"
            aria-hidden="true"
          />
          <p className="absolute bottom-6 left-6 text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-ivory/75">
            The showroom — in person
          </p>
        </div>

        <div className="flex items-center px-6 py-20 sm:px-12 lg:px-16 xl:px-24">
          <Reveal className="w-full max-w-xl">
            <p className="eyebrow flex items-center gap-3 text-bronze">
              <span className="rule" aria-hidden="true" />
              07 — Visit the store
            </p>
            <h2 className="mt-6 text-[clamp(2.5rem,4.2vw,3.9rem)] leading-[1.03] text-ivory">
              Your next
              <br />
              favourite look <em className="italic text-bronze">awaits</em>.
            </h2>
            <p className="mt-6 max-w-md text-pretty text-[0.92rem] leading-relaxed text-ivory/65">
              Step in, take your time, and see the collection in person. The showroom is
              the best place to compare colour, cloth and fit.
            </p>

            <div className="mt-9 grid gap-6 border-t border-ivory/15 pt-8 sm:grid-cols-2">
              <div>
                <p className="eyebrow text-bronze">The store</p>
                <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-ivory/75">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-bronze" aria-hidden="true" />
                  <span>
                    {site.addressLines[0]}
                    <br />
                    {site.addressLines[1]}
                  </span>
                </p>
              </div>
              <div>
                <p className="eyebrow text-bronze">Hours</p>
                <p className="mt-3 text-sm leading-relaxed text-ivory/75">{site.hours}</p>
                <button
                  type="button"
                  onClick={() => callStore(() => showNotice(phoneUnavailable))}
                  className="mt-3 inline-flex items-center gap-2 text-sm text-ivory/75 transition-colors hover:text-ivory"
                >
                  <Phone className="size-3.5 text-bronze" aria-hidden="true" />
                  {site.phoneDisplay}
                </button>
              </div>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <WhatsAppButton
                message="Hello Rohilla Cloth House — I would like to plan a visit to the store."
                className="btn btn-light"
              />
              <button
                type="button"
                onClick={() => openDirections(() => showNotice(directionsUnavailable))}
                className="btn border border-ivory/30 text-ivory hover:border-ivory/70"
              >
                Get directions
              </button>
            </div>
            <p className="mt-5 text-[0.68rem] leading-relaxed text-ivory/40">
              Store details shown are editable placeholders for this preview.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
