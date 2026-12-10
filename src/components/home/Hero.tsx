import { motion, useReducedMotion } from 'motion/react'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { EASE, EASE_IO } from '../../lib/motion'

const headline = [
  { text: 'Elegance,', italic: false },
  { text: 'woven into', italic: true },
  { text: 'every moment.', italic: false },
]

export function Hero() {
  const reduced = useReducedMotion()

  return (
    <section className="relative bg-ivory lg:grid lg:h-[calc(100svh-112px)] lg:min-h-[640px] lg:max-h-[920px] lg:grid-cols-[46%_1fr]">
      <div className="relative h-[68svh] min-h-[460px] overflow-hidden bg-espresso lg:order-2 lg:h-full lg:min-h-0">
        <motion.div
          initial={reduced ? false : { clipPath: 'inset(0 0 100% 0)' }}
          animate={{ clipPath: 'inset(0 0 0% 0)' }}
          transition={{ duration: 1.35, ease: EASE_IO }}
          className="absolute inset-0"
        >
          <picture className="block h-full w-full">
            <source media="(min-width: 1024px)" srcSet="/images/hero.jpg" />
            <motion.img
              src="/images/hero-mobile.jpg"
              alt="Model in a crimson silk saree with a woven gold zari border, against a warm parchment studio backdrop"
              fetchPriority="high"
              initial={reduced ? false : { scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 2.4, ease: EASE }}
              className="h-full w-full object-cover object-[50%_0%] lg:object-[50%_18%]"
            />
          </picture>
          <div
            className="absolute inset-0 bg-gradient-to-t from-espresso/55 via-transparent to-espresso/10"
            aria-hidden="true"
          />
        </motion.div>

        <motion.div
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 1 }}
          className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4 sm:inset-x-8 lg:inset-x-10 lg:bottom-9"
        >
          <div className="flex items-center gap-3">
            <span className="h-10 w-px bg-ivory/40" aria-hidden="true" />
            <p className="text-[0.6rem] font-semibold uppercase tracking-[0.26em] text-ivory/80">
              The Festive Edit — now in store
            </p>
          </div>
          <p className="hidden text-[0.6rem] font-semibold uppercase tracking-[0.26em] text-ivory/60 sm:block">
            Campaign 01
          </p>
        </motion.div>
      </div>

      <div className="relative flex flex-col justify-center border-t border-line bg-ivory px-6 py-11 sm:px-10 lg:order-1 lg:border-r lg:border-t-0 lg:px-12 lg:py-14 xl:px-20">
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.7, ease: EASE }}
          className="eyebrow flex items-center gap-3 text-bronze-deep"
        >
          <span className="rule" aria-hidden="true" />
          The Indian Fashion Editorial
        </motion.p>

        <h1 className="mt-6 text-[clamp(2.6rem,4.6vw,4.6rem)] leading-[0.99] tracking-[-0.015em]">
          {headline.map((line, index) => (
            <span key={line.text} className="block overflow-hidden pb-1">
              <motion.span
                initial={reduced ? false : { y: '112%' }}
                animate={{ y: '0%' }}
                transition={{ delay: 0.42 + index * 0.11, duration: 0.95, ease: EASE }}
                className={`block ${line.italic ? 'italic text-bronze-deep' : ''}`}
              >
                {line.text}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8, ease: EASE }}
          className="mt-6 max-w-[44ch] text-pretty text-[0.94rem] leading-relaxed text-stone"
        >
          A premium showroom of Indian fashion — festive silks, considered everyday
          pieces and cloth chosen by hand. Explore the collections, or come in and
          feel them for yourself.
        </motion.p>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.8, ease: EASE }}
          className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4"
        >
          <Link to="/collections" className="btn btn-primary">
            Explore collections
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
          <Link to="/visit" className="text-link text-ink">
            Visit our store
          </Link>
        </motion.div>

        <motion.div
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.25, duration: 0.9 }}
          className="mt-10 flex items-center justify-between gap-4 border-t border-line pt-5 lg:mt-12"
        >
          <p className="text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-stone">
            Sarees · Kurtas · Lehengas · Yardage
          </p>
          <span className="flex items-center gap-2 text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-coffee">
            Scroll
            <span className="flex size-7 items-center justify-center rounded-full border border-line">
              <ArrowDown className="size-3" aria-hidden="true" />
            </span>
          </span>
        </motion.div>
      </div>
    </section>
  )
}
