import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Reveal } from '../components/Reveal'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { collections } from '../data/catalogue'

export function CollectionsPage() {
  return (
    <>
      <section className="container-x pt-14 md:pt-20">
        <nav aria-label="Breadcrumb" className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-stone">
          <ol className="flex items-center gap-2">
            <li><Link to="/" className="transition-colors hover:text-ink">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-ink">Collections</li>
          </ol>
        </nav>

        <div className="mt-10 grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-end">
          <div>
            <p className="eyebrow flex items-center gap-3 text-bronze-deep">
              <span className="rule" aria-hidden="true" />
              The showroom
            </p>
            <h1 className="mt-5 text-[clamp(3rem,6vw,5.6rem)] leading-[0.97] tracking-[-0.015em]">
              Find your <em className="italic text-bronze-deep">style</em>.
            </h1>
          </div>
          <p className="max-w-md text-pretty text-sm leading-relaxed text-stone md:justify-self-end">
            Four collections, one showroom. Browse the edit online, then come in to see
            the cloth in daylight and feel how each piece falls.
          </p>
        </div>
      </section>

      <section className="container-x pb-10 pt-16 md:pt-24">
        <div className="flex flex-col gap-20 md:gap-28">
          {collections.map((collection, index) => {
            const flipped = index % 2 === 1
            return (
              <Reveal key={collection.slug}>
                <div className="grid items-center gap-8 md:grid-cols-12 md:gap-6 lg:gap-12">
                  <div
                    className={`media ${
                      index === 1 ? 'aspect-[4/5] md:aspect-[3/4]' : 'aspect-[4/5]'
                    } md:col-span-7 ${flipped ? 'md:order-2' : ''}`}
                  >
                    <Link to={`/collections/${collection.slug}`} className="group block h-full w-full">
                      <img
                        src={collection.image}
                        alt={collection.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="transition-transform duration-[1300ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                      />
                    </Link>
                  </div>
                  <div
                    className={`md:col-span-5 ${flipped ? 'md:order-1 md:pr-10' : 'md:pl-6 lg:pl-10'}`}
                  >
                    <p className="eyebrow text-bronze-deep">
                      0{index + 1} / {collection.name}
                    </p>
                    <h2 className="mt-4 text-3xl leading-tight md:text-4xl lg:text-[2.6rem]">
                      {collection.label}
                    </h2>
                    <p className="mt-4 font-serif text-xl italic leading-snug text-coffee">
                      {collection.tagline}
                    </p>
                    <p className="mt-4 max-w-md text-pretty text-sm leading-relaxed text-stone">
                      {collection.description}
                    </p>
                    <p className="mt-6 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-stone">
                      {collection.looks.length} looks in this collection
                    </p>
                    <Link
                      to={`/collections/${collection.slug}`}
                      className="text-link mt-6 w-fit text-ink"
                    >
                      Explore {collection.name.toLowerCase()}
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>

      <section className="container-x py-20 md:py-28">
        <Reveal>
          <div className="bg-cream px-8 py-14 text-center md:px-16 md:py-16">
            <p className="eyebrow text-bronze-deep">Prefer to see it in person?</p>
            <h2 className="mx-auto mt-5 max-w-3xl text-3xl leading-[1.05] md:text-5xl">
              The showroom is where the cloth
              <br className="hidden md:block" /> really <em className="italic text-bronze-deep">speaks</em>.
            </h2>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link to="/visit" className="btn btn-primary">
                Plan a visit
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
              <WhatsAppButton
                message="Hello Rohilla Cloth House — I would like some help choosing from the collections."
                label="Enquire on WhatsApp"
                className="btn btn-outline"
              />
            </div>
          </div>
        </Reveal>
      </section>
    </>
  )
}
