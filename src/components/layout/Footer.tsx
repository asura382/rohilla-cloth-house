import { ArrowUp, ArrowUpRight, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useUI } from '../../context/UIContext'
import { collections } from '../../data/catalogue'
import { site } from '../../data/site'
import { callStore, phoneUnavailable } from '../../lib/actions'
import { WhatsAppButton } from '../WhatsAppButton'
import { Wordmark } from '../Wordmark'

const currentYear = new Date().getFullYear()

export function Footer() {
  const { showNotice } = useUI()

  return (
    <footer className="bg-espresso text-ivory">
      <div className="container-x pt-20 pb-10">
        <div className="grid gap-12 lg:grid-cols-[1.9fr_0.8fr_1fr_1.3fr] lg:gap-10">
          <div>
            <Wordmark tone="light" asLink={false} size="lg" />
            <p className="mt-7 max-w-xs text-pretty text-sm leading-relaxed text-ivory/65">
              {site.description}
            </p>
            <div className="mt-7 flex items-center gap-6 text-[0.62rem] font-semibold uppercase tracking-[0.18em]">
              <a
                href={site.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-ivory/60 transition-colors hover:text-ivory"
              >
                Instagram
                <ArrowUpRight className="size-3" aria-hidden="true" />
              </a>
              <a
                href={site.facebook}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-ivory/60 transition-colors hover:text-ivory"
              >
                Facebook
                <ArrowUpRight className="size-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          <nav aria-label="Footer explore">
            <p className="eyebrow text-bronze">Explore</p>
            <ul className="mt-6 space-y-3 text-sm text-ivory/70">
              <li><Link className="transition-colors hover:text-ivory" to="/">Home</Link></li>
              <li><Link className="transition-colors hover:text-ivory" to="/collections">Collections</Link></li>
              <li><Link className="transition-colors hover:text-ivory" to="/lookbook">Lookbook</Link></li>
              <li><Link className="transition-colors hover:text-ivory" to="/about">About</Link></li>
              <li><Link className="transition-colors hover:text-ivory" to="/visit">Visit Us</Link></li>
            </ul>
          </nav>

          <nav aria-label="Footer collections">
            <p className="eyebrow text-bronze">Collections</p>
            <ul className="mt-6 space-y-3 text-sm text-ivory/70">
              {collections.map((collection) => (
                <li key={collection.slug}>
                  <Link
                    className="transition-colors hover:text-ivory"
                    to={`/collections/${collection.slug}`}
                  >
                    {collection.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow text-bronze">Visit the showroom</p>
            <address className="mt-6 space-y-2 text-sm not-italic leading-relaxed text-ivory/70">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-3.5 shrink-0 text-bronze" aria-hidden="true" />
                <span>
                  {site.addressLines[0]}
                  <br />
                  {site.addressLines[1]}
                </span>
              </p>
              <p className="pt-2 text-ivory/55">{site.hours}</p>
              <p>
                <button
                  type="button"
                  onClick={() => callStore(() => showNotice(phoneUnavailable))}
                  className="inline-flex items-center gap-2 transition-colors hover:text-ivory"
                >
                  <Phone className="size-3.5 text-bronze" aria-hidden="true" />
                  {site.phoneDisplay}
                </button>
              </p>
              <p>
                <a href={`mailto:${site.email}`} className="transition-colors hover:text-ivory">
                  {site.email}
                </a>
              </p>
            </address>
            <WhatsAppButton
              message="Hello Rohilla Cloth House — I would like to make an enquiry."
              label="WhatsApp enquiry"
              className="btn mt-6 border border-ivory/25 px-5 py-3 text-[0.62rem] text-ivory hover:border-ivory/60"
            />
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-ivory/15 pt-6 text-[0.65rem] tracking-wide text-ivory/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} {site.name}. All rights reserved.</p>
          <p>Demo preview — illustrative collections, imagery and store details.</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-2 text-ivory/60 transition-colors hover:text-ivory"
          >
            Back to top
            <ArrowUp className="size-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}
