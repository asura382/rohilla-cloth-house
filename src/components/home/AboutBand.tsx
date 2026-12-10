import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Reveal } from '../Reveal'

export function AboutBand() {
  return (
    <section className="container-x py-24 md:py-32">
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative order-2 lg:order-1">
          <div className="media aspect-[4/3] lg:aspect-[5/6]">
            <img
              src="/images/store-interior.jpg"
              alt="The Rohilla Cloth House showroom — rails of silk sarees and kurtas in warm light"
              loading="lazy"
              decoding="async"
              className="transition-transform duration-[1400ms] hover:scale-[1.03]"
            />
          </div>
          <div className="media absolute -bottom-8 -right-4 hidden aspect-square w-[34%] border-[10px] border-ivory sm:block">
            <img
              src="/images/fabric-detail.jpg"
              alt="Close detail of gold zari and sequin embroidery on crimson silk"
              loading="lazy"
              decoding="async"
            />
          </div>
          <span
            aria-hidden="true"
            className="absolute -left-3 -top-3 hidden h-24 w-24 border-l border-t border-bronze/50 sm:block"
          />
        </Reveal>

        <Reveal delay={0.1} className="order-1 lg:order-2">
          <p className="eyebrow flex items-center gap-3 text-bronze-deep">
            <span className="rule" aria-hidden="true" />
            05 — The house
          </p>
          <h2 className="mt-6 text-4xl leading-[1.03] md:text-5xl">
            A clothing destination,
            <br />
            built around <em className="italic text-bronze-deep">style</em>.
          </h2>
          <p className="mt-6 max-w-lg text-pretty text-[0.95rem] leading-relaxed text-stone">
            Rohilla Cloth House brings ethnic wear, occasion dressing and everyday
            pieces under one roof — with a cloth counter for the yardage you came for.
            The selection is kept considered, and the assistance is personal and
            unhurried.
          </p>
          <p className="mt-4 max-w-lg text-pretty text-[0.95rem] leading-relaxed text-stone">
            Come in with an occasion, a colour in mind, or nothing at all. See the cloth
            in daylight and let the choice happen in person.
          </p>
          <Link to="/about" className="text-link mt-8 text-ink">
            More about the house
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
