import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Reveal } from '../components/Reveal'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { lookbook } from '../data/lookbook'

export function LookbookPage() {
  const [lead, wide, ...rest] = lookbook

  return (
    <>
      <section className="container-x pt-14 md:pt-20">
        <div className="grid items-end gap-10 md:grid-cols-[1.1fr_0.9fr] md:gap-14">
          <Reveal>
            <nav aria-label="Breadcrumb" className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-stone">
              <ol className="flex items-center gap-2">
                <li><Link to="/" className="transition-colors hover:text-ink">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li className="text-ink">Lookbook</li>
              </ol>
            </nav>
            <p className="eyebrow mt-10 flex items-center gap-3 text-bronze-deep">
              <span className="rule" aria-hidden="true" />
              The lookbook
            </p>
            <h1 className="mt-5 text-[clamp(3rem,6.4vw,6rem)] leading-[0.94] tracking-[-0.02em]">
              The <em className="italic text-bronze-deep">lookbook</em>.
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-[0.95rem] leading-relaxed text-stone">
              A styling edit from the showroom — Indian silhouettes photographed in
              courtyards, studio light and the late afternoon. Find a look you love, then
              enquire about it or see it in person.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <figure>
              <div className="media aspect-[4/5]">
                <img
                  src={lead.image}
                  alt={lead.alt}
                  fetchPriority="high"
                  className="transition-transform duration-[1500ms] hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-3 flex items-baseline justify-between gap-4">
                <div>
                  <p className="font-serif text-lg leading-snug">{lead.title}</p>
                  <p className="mt-0.5 text-xs text-stone">{lead.note}</p>
                  <WhatsAppButton
                    message={`Hello Rohilla Cloth House — I would like to enquire about the look “${lead.title}” from the lookbook.`}
                    label="Enquire"
                    className="text-link mt-3 text-ink"
                  />
                </div>
                <p className="shrink-0 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-bronze-deep">
                  Look 01
                </p>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <section className="container-x pb-16 pt-14 md:pb-24 md:pt-20">
        <div className="grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 md:grid-cols-12">
          {wide && (
            <Reveal className="sm:col-span-2 md:col-span-12">
              <figure>
                <div className="media aspect-[16/9] md:aspect-[21/9]">
                  <img
                    src={wide.image}
                    alt={wide.alt}
                    loading="lazy"
                    decoding="async"
                    className="object-[70%_40%] transition-transform duration-[1500ms] hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-3">
                  <div>
                    <p className="font-serif text-xl leading-snug">{wide.title}</p>
                    <p className="mt-0.5 text-xs text-stone">{wide.note}</p>
                  </div>
                  <WhatsAppButton
                    message={`Hello Rohilla Cloth House — I would like to enquire about the look “${wide.title}” from the lookbook.`}
                    label="Enquire about this look"
                    className="text-link text-ink"
                  />
                </figcaption>
              </figure>
            </Reveal>
          )}

          {rest.map((frame, index) => (
            <Reveal
              key={frame.id}
              delay={(index % 3) * 0.06}
              className="sm:col-span-1 md:col-span-4"
            >
              <figure>
                <div className={`media ${index % 3 === 1 ? 'aspect-square' : 'aspect-[3/4]'}`}>
                  <img
                    src={frame.image}
                    alt={frame.alt}
                    loading="lazy"
                    decoding="async"
                    className="transition-transform duration-[1400ms] hover:scale-[1.04]"
                  />
                </div>
                <figcaption className="mt-4">
                  <p className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-stone">
                    Look {String(index + 3).padStart(2, '0')}
                  </p>
                  <p className="mt-1 font-serif text-xl leading-snug">{frame.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-stone">{frame.note}</p>
                  <WhatsAppButton
                    message={`Hello Rohilla Cloth House — I would like to enquire about the look “${frame.title}” from the lookbook.`}
                    label="Enquire"
                    className="text-link mt-3 text-ink"
                  />
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-cream/60">
        <div className="container-narrow py-20 text-center md:py-24">
          <Reveal>
            <p className="eyebrow text-bronze-deep">See it in person</p>
            <h2 className="mx-auto mt-5 max-w-3xl text-3xl leading-[1.05] md:text-5xl">
              The look you love is
              <br className="hidden md:block" /> waiting in the <em className="italic text-bronze-deep">showroom</em>.
            </h2>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link to="/visit" className="btn btn-primary">
                Plan a visit
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
              <WhatsAppButton
                message="Hello Rohilla Cloth House — I would like to ask about a look from the lookbook."
                className="btn btn-outline"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
