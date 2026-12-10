import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight, MapPin, Phone, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useUI } from '../../context/UIContext'
import { collections } from '../../data/catalogue'
import { site } from '../../data/site'
import { callStore, phoneUnavailable } from '../../lib/actions'
import { drawerTransition } from '../../lib/motion'
import { WhatsAppButton } from '../WhatsAppButton'
import { Wordmark } from '../Wordmark'

export function MobileMenu() {
  const { menuOpen, closeMenu, showNotice } = useUI()
  const reduced = useReducedMotion()
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (menuOpen) closeButtonRef.current?.focus()
  }, [menuOpen])

  return (
    <div
      aria-hidden={!menuOpen}
      inert={!menuOpen}
      className={`fixed inset-0 z-[80] ${menuOpen ? '' : 'pointer-events-none'}`}
    >
      <motion.div
        initial={false}
        animate={{ opacity: menuOpen ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 bg-espresso/50"
        onClick={closeMenu}
      />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        initial={false}
        animate={{ x: menuOpen ? 0 : reduced ? 0 : '-101%' }}
        transition={reduced ? { duration: 0 } : drawerTransition}
        className="absolute inset-y-0 left-0 flex w-[min(88vw,400px)] flex-col bg-ivory"
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <Wordmark size="sm" />
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeMenu}
            aria-label="Close menu"
            className="p-2 text-ink"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-8">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {[
              { to: '/', label: 'Home' },
              { to: '/collections', label: 'Collections' },
              { to: '/lookbook', label: 'Lookbook' },
              { to: '/about', label: 'About' },
              { to: '/visit', label: 'Visit Us' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={closeMenu}
                className="flex items-center justify-between border-b border-line/70 py-4 font-serif text-2xl leading-none text-ink transition-colors hover:text-bronze-deep"
              >
                {item.label}
                <ArrowRight className="size-4 text-bronze" aria-hidden="true" />
              </Link>
            ))}
          </nav>

          <div className="mt-10">
            <p className="eyebrow text-bronze-deep">Explore</p>
            <ul className="mt-4 space-y-2.5">
              {collections.map((collection) => (
                <li key={collection.slug}>
                  <Link
                    to={`/collections/${collection.slug}`}
                    onClick={closeMenu}
                    className="text-sm text-coffee hover:text-bronze-deep"
                  >
                    {collection.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-line px-6 py-6">
          <p className="flex items-start gap-2 text-xs leading-relaxed text-stone">
            <MapPin className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
            <span>
              {site.addressLines.join(', ')}
              <br />
              {site.hours}
            </span>
          </p>
          <div className="mt-5 flex flex-col gap-3">
            <WhatsAppButton
              message="Hello Rohilla Cloth House — I would like to make an enquiry."
              className="btn btn-primary w-full"
            />
            <button
              type="button"
              onClick={() => callStore(() => showNotice(phoneUnavailable))}
              className="btn btn-outline w-full"
            >
              <Phone className="size-3.5" aria-hidden="true" />
              Call the store
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
