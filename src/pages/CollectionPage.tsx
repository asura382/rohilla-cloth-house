import { ArrowRight } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { Reveal } from '../components/Reveal'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { getCollection, otherCollections } from '../data/catalogue'
import { NotFoundPage } from './NotFoundPage'

const spanClasses = [
  'md:col-span-7',
  'md:col-span-5 md:mt-20',
  'md:col-span-5',
  'md:col-span-7 md:mt-20',
  'md:col-span-6',
  'md:col-span-6 md:mt-20',
]

const aspectClasses = [
  'aspect-[4/5]',
  'aspect-[3/4]',
  'aspect-[3/4]',
  'aspect-[4/5]',
  'aspect-square',
  'aspect-[3/4]',
]

export function CollectionPage() {
  const { category } = useParams()
  const collection = getCollection(category)

  if (!collection) return <NotFoundPage />

  return (
    <>
      <section className="container-x pt-12 md:pt-16">
        <nav aria-label="Breadcrumb" className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-stone">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link to="/" className="transition-colors hover:text-ink">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link to="/collections" className="transition-colors hover:text-ink">Collections</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-ink">{collection.label}</li>
          </ol>
        </nav>

        <div className="mt-8 grid items-end gap-10 pb-12 md:grid-cols-[1fr_0.85fr] md:gap-14">
          <Reveal>
            <p className="eyebrow flex items-center gap-3 text-bronze-deep">
              <span className="rule" aria-hidden="true" />
              The {collection.name.toLowerCase()} collection
            </p>
            <h1 className="mt-5 text-[clamp(2.9rem,5.6vw,5.2rem)] leading-[0.97] tracking-[-0.015em]">
              {collection.label}
            </h1>
            <p className="mt-5 max-w-md font-serif text-2xl italic leading-snug text-coffee">
              {collection.tagline}
            </p>
            <p className="mt-6 max-w-xl text-pretty text-[0.95rem] leading-relaxed text-stone">
              {collection.intro}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <WhatsAppButton
                message={`Hello Rohilla Cloth House — I would like to know more about the ${collection.label}.`}
                label="Enquire about this collection"
                className="btn btn-primary"
              />
              <Link to="/visit" className="text-link text-ink">
                See it in store
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="media aspect-[4/5] md:aspect-[3/4]">
              <img
                src={collection.image}
                alt={collection.imageAlt}
                fetchPriority="high"
                className="transition-transform duration-[1500ms] hover:scale-[1.03]"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container-x pb-16 md:pb-24">
        <div className="flex flex-wrap items-end justify-between gap-4 border-t border-line pt-8">
          <div>
            <p className="eyebrow text-bronze-deep">The edit</p>
            <h2 className="mt-3 text-3xl leading-tight md:text-4xl">Looks from the collection</h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-stone">
            {collection.looks.length} looks shown. Ask about any piece on WhatsApp, or
            bring the screenshot into the store.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 md:grid-cols-12">
          {collection.looks.map((look, index) => (
            <Reveal
              key={look.id}
              delay={(index % 3) * 0.06}
              className={`${spanClasses[index % spanClasses.length]} sm:col-span-1`}
            >
              <figure>
                <div className={`media ${aspectClasses[index % aspectClasses.length]}`}>
                  <img
                    src={look.image}
                    alt={look.alt}
                    loading="lazy"
                    decoding="async"
                    className="transition-transform duration-[1400ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.04]"
                  />
                </div>
                <figcaption className="mt-4">
                  <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-stone">
                    {look.fabric}
                  </p>
                  <h3 className="mt-1.5 font-serif text-xl leading-snug">{look.name}</h3>
                  <p className="mt-1 max-w-md text-sm leading-relaxed text-stone">{look.note}</p>
                  <WhatsAppButton
                    message={`Hello Rohilla Cloth House — I would like to enquire about the ${look.name} from the ${collection.label}.`}
                    label="Enquire about this look"
                    className="text-link mt-4 text-ink"
                  />
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-cream/60">
        <div className="container-x grid gap-8 py-14 md:grid-cols-[0.9fr_1.1fr] md:items-center md:gap-16 md:py-16">
          <Reveal>
            <p className="eyebrow text-bronze-deep">Details, up close</p>
            <h2 className="mt-4 text-3xl leading-tight md:text-4xl">
              Every piece has a detail worth
              <em className="italic text-bronze-deep"> leaning in</em> for.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-stone">
              Zari that catches the light, a printed edge, the weight of a silk length —
              details are best judged in the hand and in daylight.
            </p>
            <Link to="/visit" className="text-link mt-6 w-fit text-ink">
              Visit the showroom
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </Reveal>
          <Reveal delay={0.08} className="grid grid-cols-2 gap-4">
            <div className="media aspect-[3/4]">
              <img
                src="/images/fabric-detail.jpg"
                alt="Macro detail of gold zari embroidery on crimson silk"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="media mt-8 aspect-[3/4]">
              <img
                src="/images/fabric-counter.jpg"
                alt="Hands lifting a block-printed cotton from a rail at the cloth counter"
                loading="lazy"
                decoding="async"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container-x py-20 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-3xl leading-tight md:text-4xl">Continue exploring</h2>
          <Link to="/collections" className="text-link text-ink">
            All collections
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {otherCollections(collection.slug).map((other, index) => (
            <Reveal key={other.slug} delay={index * 0.06}>
              <Link to={`/collections/${other.slug}`} className="group block">
                <div className="media aspect-[4/3]">
                  <img
                    src={other.image}
                    alt={other.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="transition-transform duration-[1200ms] group-hover:scale-[1.05]"
                  />
                </div>
                <p className="mt-3 font-serif text-xl leading-tight transition-colors group-hover:text-bronze-deep">
                  {other.label}
                </p>
                <p className="mt-0.5 text-xs text-stone">{other.tagline}</p>
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="mt-14 border-t border-line pt-10 text-center">
          <p className="font-serif text-2xl">Looking for something specific?</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-stone">
            Share the occasion and we will help you find the piece — or the cloth for it.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <WhatsAppButton
              message={`Hello Rohilla Cloth House — I am looking for something specific in the ${collection.label}.`}
              className="btn btn-primary"
            />
            <Link to="/visit" className="btn btn-outline">
              Visit the store
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
