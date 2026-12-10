import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { collections } from '../../data/catalogue'
import type { Collection } from '../../data/types'
import { Reveal } from '../Reveal'
import { SectionHead } from '../SectionHead'

function CollectionTile({
  collection,
  number,
  className = '',
  aspect = 'aspect-[4/5]',
  imageClassName = '',
}: {
  collection: Collection
  number: string
  className?: string
  aspect?: string
  imageClassName?: string
}) {
  return (
    <Link to={`/collections/${collection.slug}`} className={`group relative block overflow-hidden ${className}`}>
      <div className={`media ${aspect} h-full`}>
        <img
          src={collection.image}
          alt={collection.imageAlt}
          loading="lazy"
          decoding="async"
          className={`transition-transform duration-[1200ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] ${imageClassName}`}
        />
      </div>
      <div
        className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-espresso/5 to-transparent"
        aria-hidden="true"
      />
      <span className="eyebrow absolute left-5 top-5 text-[0.6rem] text-ivory/70">{number}</span>
      <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
        <div>
          <h3 className="font-serif text-2xl leading-tight text-ivory lg:text-[1.7rem]">
            {collection.label}
          </h3>
          <p className="mt-1 text-xs text-ivory/70">{collection.tagline}</p>
        </div>
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-ivory/40 text-ivory transition-all duration-300 group-hover:border-ivory group-hover:bg-ivory group-hover:text-ink">
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </span>
      </div>
    </Link>
  )
}

export function CollectionDiscovery() {
  const [women, men, ethnic, fabrics] = collections

  return (
    <section className="container-x py-24 md:py-32">
      <Reveal>
        <SectionHead
          index="01"
          eyebrow="Collections"
          title={<>Find your <em className="italic text-bronze-deep">style</em>.</>}
          copy="Four ways into the showroom — each chosen for cut, cloth and the way it moves through a day."
          link={{ to: '/collections', label: 'All collections' }}
        />
      </Reveal>

      <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <CollectionTile
            collection={women}
            number="01 / Women"
            aspect="aspect-[4/5]"
          />
        </Reveal>
        <Reveal delay={0.08} className="lg:col-span-4 lg:mt-16">
          <CollectionTile
            collection={men}
            number="02 / Men"
            aspect="aspect-[3/4]"
          />
        </Reveal>
        <Reveal delay={0.16} className="md:col-span-2 lg:col-span-3 lg:mt-32">
          <CollectionTile
            collection={ethnic}
            number="03 / Ethnic"
            aspect="aspect-[3/4] md:aspect-[16/10] lg:aspect-[3/4]"
            imageClassName="object-top"
          />
        </Reveal>
      </div>

      <Reveal delay={0.1} className="mt-6 md:mt-10">
        <Link
          to={`/collections/${fabrics.slug}`}
          className="group grid overflow-hidden bg-cream transition-colors duration-500 hover:bg-sand/60 md:grid-cols-12"
        >
          <div className="media relative aspect-[16/9] md:col-span-5 md:aspect-auto md:min-h-[340px]">
            <img
              src={fabrics.image}
              alt={fabrics.imageAlt}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 transition-transform duration-[1200ms] group-hover:scale-[1.04]"
            />
          </div>
          <div className="flex flex-col justify-center gap-4 p-8 md:col-span-7 md:p-12 lg:p-14">
            <p className="eyebrow text-bronze-deep">04 / Fabrics &amp; Yardage</p>
            <h3 className="font-serif text-3xl leading-tight md:text-4xl">{fabrics.tagline}</h3>
            <p className="max-w-lg text-pretty text-sm leading-relaxed text-stone">
              {fabrics.description}
            </p>
            <span className="text-link mt-2 w-fit text-ink">
              Enter the cloth room
              <ArrowRight
                className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </span>
          </div>
        </Link>
      </Reveal>
    </section>
  )
}
