import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ChevronDown, Menu } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useUI } from '../../context/UIContext'
import { collections } from '../../data/catalogue'
import { site } from '../../data/site'
import { EASE } from '../../lib/motion'
import { WhatsAppButton } from '../WhatsAppButton'
import { Wordmark } from '../Wordmark'

function AnnouncementBar() {
  const reduced = useReducedMotion()
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % site.announcements.length)
    }, 5200)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <div className="bg-espresso text-ivory">
      <div className="container-x flex h-9 items-center justify-center">
        <div className="relative flex h-full items-center overflow-hidden">
          {reduced ? (
            <p className="text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-ivory/85">
              {site.announcements[0]}
            </p>
          ) : (
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-ivory/85"
              >
                {site.announcements[index]}
              </motion.p>
            </AnimatePresence>
          )}
        </div>
      </div>
    </div>
  )
}

function NavItem({ to, label, onNavigate }: { to: string; label: string; onNavigate?: () => void }) {
  const { pathname } = useLocation()
  const active = to === '/' ? pathname === '/' : pathname === to || pathname.startsWith(`${to}/`)

  return (
    <Link to={to} className="nav-link" data-active={active ? 'true' : 'false'} onClick={onNavigate}>
      {label}
    </Link>
  )
}

export function Header() {
  const { openMenu } = useUI()
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const closeTimer = useRef<number | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const [lastPath, setLastPath] = useState(pathname)
  if (pathname !== lastPath) {
    setLastPath(pathname)
    if (megaOpen) setMegaOpen(false)
  }

  useEffect(() => {
    if (!megaOpen) return
    const onPointerDown = (event: MouseEvent | TouchEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setMegaOpen(false)
      }
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('touchstart', onPointerDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('touchstart', onPointerDown)
    }
  }, [megaOpen])

  const scheduleClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => setMegaOpen(false), 140)
  }

  const cancelClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current)
  }

  return (
    <>
      <AnnouncementBar />
      <header
        ref={headerRef}
        onMouseLeave={scheduleClose}
        className={`sticky top-0 z-50 border-b transition-[background-color,border-color] duration-300 ${
          scrolled || megaOpen
            ? 'border-line bg-ivory/95 backdrop-blur-sm'
            : 'border-transparent bg-ivory'
        }`}
      >
        <div className="container-x grid h-[76px] grid-cols-[1fr_auto_1fr] items-center gap-4">
          <div className="flex items-center">
            <Wordmark />
          </div>

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex xl:gap-10">
            <NavItem to="/" label="Home" />
            <div onMouseEnter={() => { cancelClose(); setMegaOpen(true) }} className="flex items-center">
              <button
                type="button"
                aria-expanded={megaOpen}
                aria-controls="collections-panel"
                onClick={() => setMegaOpen((open) => !open)}
                className="nav-link flex items-center gap-1.5"
                data-active={pathname.startsWith('/collections') ? 'true' : 'false'}
              >
                Collections
                <ChevronDown
                  className={`size-3 transition-transform duration-300 ${megaOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
            </div>
            <NavItem to="/lookbook" label="Lookbook" />
            <NavItem to="/about" label="About" />
            <NavItem to="/visit" label="Visit Us" />
          </nav>

          <div className="flex items-center justify-end gap-2">
            <WhatsAppButton
              message="Hello Rohilla Cloth House — I would like to make an enquiry."
              label="Enquire"
              className="hidden items-center gap-2 border border-line px-4 py-2.5 text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-ink transition-colors hover:border-ink sm:inline-flex"
              iconClassName="size-3.5 text-bronze-deep"
            />
            <button
              type="button"
              onClick={openMenu}
              aria-label="Open menu"
              className="-mr-1 p-2.5 text-ink lg:hidden"
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {megaOpen && (
            <motion.div
              id="collections-panel"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: EASE }}
              onMouseEnter={cancelClose}
              className="absolute inset-x-0 top-full hidden border-b border-line bg-ivory lg:block"
            >
              <div className="container-x grid gap-12 py-10 lg:grid-cols-[1.7fr_1fr]">
                <div>
                  <p className="eyebrow text-bronze-deep">Explore the collections</p>
                  <div className="mt-6 grid grid-cols-4 gap-5">
                    {collections.map((collection) => (
                      <Link
                        key={collection.slug}
                        to={`/collections/${collection.slug}`}
                        className="group"
                        onClick={() => setMegaOpen(false)}
                      >
                        <div className="media aspect-[4/3]">
                          <img
                            src={collection.image}
                            alt=""
                            loading="lazy"
                            className="transition-transform duration-700 group-hover:scale-[1.04]"
                          />
                        </div>
                        <p className="mt-3 font-serif text-lg leading-tight transition-colors group-hover:text-bronze-deep">
                          {collection.name}
                        </p>
                        <p className="mt-0.5 text-xs text-stone">{collection.tagline}</p>
                      </Link>
                    ))}
                  </div>
                </div>
                <div className="border-l border-line pl-10">
                  <p className="eyebrow text-bronze-deep">In the showroom</p>
                  <ul className="mt-6 space-y-3 text-sm">
                    <li><Link to="/collections/ethnic" onClick={() => setMegaOpen(false)} className="hover:text-bronze-deep">The festive edit</Link></li>
                    <li><Link to="/collections/fabrics" onClick={() => setMegaOpen(false)} className="hover:text-bronze-deep">The cloth room</Link></li>
                    <li><Link to="/lookbook" onClick={() => setMegaOpen(false)} className="hover:text-bronze-deep">The lookbook</Link></li>
                    <li><Link to="/visit" onClick={() => setMegaOpen(false)} className="hover:text-bronze-deep">Plan your visit</Link></li>
                  </ul>
                  <p className="mt-8 max-w-[24ch] font-serif text-xl italic leading-snug text-coffee">
                    “Chosen slowly, worn often.”
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}
