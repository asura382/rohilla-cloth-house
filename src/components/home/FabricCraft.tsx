import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Reveal } from '../Reveal'

const notes = [
  { title: 'Zari & sequin', note: 'Gold thread catching the light on deep silks.' },
  { title: 'Block print', note: 'Printed cottons in warm, layered paisleys.' },
  { title: 'Chanderi & silk', note: 'Weightless weaves with a quiet, fine sheen.' },
]

export function FabricCraft() {
  return (
    <section className="border-y border-line bg-cream/60">
      <div className="container-x grid items-center gap-14 py-24 md:py-32 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
        <Reveal className="relative">
          <div className="grid grid-cols-12 items-start gap-4 md:gap-5">
            <div className="media col-span-7 aspect-[4/5]">
              <img
                src="/images/fabric-detail.jpg"
                alt="Macro detail of gold zari embroidery on crimson silk"
                loading="lazy"
                decoding="async"
                className="transition-transform duration-[1400ms] hover:scale-[1.03]"
              />
            </div>
            <div className="media col-span-5 mt-14 aspect-[3/4] md:mt-20">
              <img
                src="/images/fabrics-cover.jpg"
                alt="Folded silk and block-printed fabrics in jewel tones"
                loading="lazy"
                decoding="async"
                className="transition-transform duration-[1400ms] hover:scale-[1.03]"
              />
            </div>
          </div>
          <div className="media mt-4 aspect-[16/7] md:mt-5">
            <img
              src="/images/fabric-counter.jpg"
              alt="Hands lifting a block-printed cotton from a rail at the cloth counter"
              loading="lazy"
              decoding="async"
              className="object-[50%_60%] transition-transform duration-[1400ms] hover:scale-[1.03]"
            />
          </div>
          <span
            aria-hidden="true"
            className="absolute -left-3 -top-3 hidden h-20 w-20 border-l border-t border-bronze/50 sm:block"
          />
        </Reveal>

        <Reveal delay={0.1}>
          <p className="eyebrow flex items-center gap-3 text-bronze-deep">
            <span className="rule" aria-hidden="true" />
            02 — Cloth &amp; detail
          </p>
          <h2 className="mt-6 text-4xl leading-[1.03] md:text-5xl">
            Every detail
            <br />
            tells <em className="italic text-bronze-deep">a story</em>.
          </h2>
          <p className="mt-6 max-w-lg text-pretty text-[0.95rem] leading-relaxed text-stone">
            Look closely and the cloth does the talking — zari that catches the light,
            printed cottons, the weight of a silk length in the hand. The cloth room is
            where you can compare them side by side, in daylight.
          </p>

          <ul className="mt-9 border-t border-line">
            {notes.map((item, index) => (
              <li key={item.title} className="flex items-baseline gap-5 border-b border-line py-4">
                <span className="text-[0.65rem] font-bold tracking-[0.2em] text-bronze-deep">
                  0{index + 1}
                </span>
                <div>
                  <p className="font-serif text-lg leading-snug">{item.title}</p>
                  <p className="mt-0.5 text-sm text-stone">{item.note}</p>
                </div>
              </li>
            ))}
          </ul>

          <Link to="/collections/fabrics" className="text-link mt-8 text-ink">
            Explore the cloth room
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
