import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useUI } from '../../context/UIContext'
import { whatsappUnavailable } from '../../lib/actions'
import { openWhatsApp } from '../../lib/whatsapp'

export function CampaignSpotlight() {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { showNotice } = useUI()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-5%', '5%'])

  return (
    <section className="bg-espresso text-ivory">
      <div ref={ref} className="relative min-h-[620px] overflow-hidden lg:min-h-[760px]">
        <motion.img
          src="/images/campaign-festive.jpg"
          alt="Woman in an emerald and gold lehenga inside a dark heritage archway"
          loading="lazy"
          decoding="async"
          style={reduced ? undefined : { y }}
          className="absolute inset-0 h-[112%] w-full object-cover object-[70%_35%] lg:object-[62%_center]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/25 to-transparent lg:bg-gradient-to-r lg:from-espresso/90 lg:via-espresso/45 lg:to-transparent"
          aria-hidden="true"
        />
        <div className="container-x relative flex min-h-[620px] items-end py-20 lg:min-h-[760px] lg:items-center lg:py-24">
          <div className="max-w-xl">
            <p className="eyebrow flex items-center gap-3 text-bronze">
              <span className="rule" aria-hidden="true" />
              The festive edit
            </p>
            <h2 className="mt-6 text-[clamp(2.5rem,4.6vw,4.4rem)] leading-[1.02] text-ivory">
              Made for the
              <br />
              moments that <em className="italic text-bronze">matter</em>.
            </h2>
            <p className="mt-6 max-w-md text-pretty text-[0.92rem] leading-relaxed text-ivory/65">
              Silk that catches the light, colour kept deliberately rich. A short, sharp
              edit of occasion pieces — nothing to sift through.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link to="/collections/ethnic" className="btn btn-light">
                Explore the edit
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={() =>
                  openWhatsApp(
                    'Hello Rohilla Cloth House — I would like to ask about festive pieces in store.',
                    () => showNotice(whatsappUnavailable),
                  )
                }
                className="text-link text-ivory/75 hover:text-ivory"
              >
                <MessageCircle className="size-3.5" aria-hidden="true" />
                Enquire on WhatsApp
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
