import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Reveal } from '../components/Reveal'

const values = [
  {
    number: '01',
    title: 'Selection',
    copy: 'A considered list, not an endless one. Pieces are chosen to work with the rest of the rail.',
  },
  {
    number: '02',
    title: 'Cloth',
    copy: 'Texture over trend — weaves and prints that wear well and feel right in the hand.',
  },
  {
    number: '03',
    title: 'Service',
    copy: 'Advice at your pace, in person — for a wedding, a work wardrobe or a single kurta.',
  },
]

export function AboutPage() {
  return (
    <>
      <section className="container-x pb-16 pt-14 md:pb-24 md:pt-20">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <nav aria-label="Breadcrumb" className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-stone">
              <Link to="/" className="transition-colors hover:text-ink">Home</Link>
              <span className="mx-2" aria-hidden="true">/</span>
              <span className="text-ink">About</span>
            </nav>
            <p className="eyebrow mt-10 flex items-center gap-3 text-bronze-deep">
              <span className="rule" aria-hidden="true" />
              The house
            </p>
            <h1 className="mt-6 text-[clamp(2.9rem,5.2vw,4.7rem)] leading-[0.98] tracking-[-0.015em]">
              A clothing destination,
              <br />
              built around <em className="italic text-bronze-deep">style</em>.
            </h1>
            <p className="mt-7 max-w-xl text-pretty leading-relaxed text-stone">
              Rohilla Cloth House is a showroom for Indian fashion — ethnic wear,
              occasion dressing and everyday pieces brought together, with a cloth
              counter for the yardage you came for. A considered selection, seen and
              felt in person.
            </p>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-5">
            <div className="relative">
              <div className="media aspect-[4/5] lg:ml-auto lg:w-[90%]">
                <img
                  src="/images/store-interior.jpg"
                  alt="The showroom — rails of silk sarees and kurtas in warm light"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <span
                aria-hidden="true"
                className="absolute -bottom-3 -left-3 h-28 w-28 border-b border-l border-bronze/50"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-cream/40">
        <div className="container-narrow grid gap-12 py-20 md:grid-cols-2 md:gap-20 md:py-28">
          <Reveal>
            <p className="font-serif text-2xl leading-snug text-ink md:text-[1.7rem]">
              We believe a wardrobe is gathered slowly — piece by piece, around things
              that are well made and genuinely worn.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="space-y-5 text-[0.95rem] leading-relaxed text-stone">
              <p>
                The selection is kept considered on purpose. A piece has to earn its
                place: cloth that wears well, a cut that flatters without effort, and a
                colour that works with what is already at home.
              </p>
              <p>
                For celebrations, festive pieces without excess. For everyday, easy
                silhouettes that hold their shape through a long day. And because a
                cloth house is ultimately about cloth, a counter of prints, weaves and
                yardage.
              </p>
              <p>
                Come in with an occasion, a colour in mind, or nothing at all. The
                assistance is personal and unhurried.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container-x py-20 md:py-28">
        <Reveal>
          <div className="flex items-end justify-between gap-6">
            <h2 className="text-3xl leading-tight md:text-4xl">What we hold to</h2>
            <span className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-stone">
              Three principles
            </span>
          </div>
        </Reveal>
        <div className="mt-10 grid gap-10 border-t border-line pt-10 md:grid-cols-3 md:gap-0">
          {values.map((value, index) => (
            <Reveal
              key={value.number}
              delay={index * 0.07}
              className="md:border-l md:border-line md:px-10 md:first:border-l-0 md:first:pl-0"
            >
              <p className="text-[0.65rem] font-bold tracking-[0.22em] text-bronze-deep">{value.number}</p>
              <h3 className="mt-3 font-serif text-2xl">{value.title}</h3>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-stone">{value.copy}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-x pb-20 md:pb-28">
        <div className="grid gap-5 md:grid-cols-2">
          <Reveal>
            <div className="media aspect-[4/3]">
              <img
                src="/images/fabric-detail.jpg"
                alt="Macro detail of gold zari embroidery on crimson silk"
                loading="lazy"
                decoding="async"
                className="transition-transform duration-[1400ms] hover:scale-[1.03]"
              />
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="media aspect-[4/3]">
              <img
                src="/images/fabrics-cover.jpg"
                alt="Folded silk and block-printed fabrics in crimson, emerald and indigo"
                loading="lazy"
                decoding="async"
                className="transition-transform duration-[1400ms] hover:scale-[1.03]"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container-x pb-24">
        <Reveal>
          <div className="grid overflow-hidden bg-espresso text-ivory md:grid-cols-[1.2fr_1fr]">
            <div className="p-8 md:p-14">
              <p className="eyebrow text-bronze">Visit the showroom</p>
              <h2 className="mt-5 text-4xl leading-[1.03] md:text-5xl">
                Come in, take your time.
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-ivory/60">
                See the cloth in daylight, feel the fall of a kurta, and talk through
                what you are looking for. Store details and directions are on the visit
                page.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                <Link to="/visit" className="btn btn-light">
                  Plan a visit
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
                <Link to="/collections" className="text-link text-ivory/70 hover:text-ivory">
                  Browse the collections
                </Link>
              </div>
            </div>
            <div className="media relative min-h-[280px] md:min-h-full">
              <img
                src="/images/edit-women.jpg"
                alt="Woman in a teal and gold anarkali in a sunlit courtyard"
                loading="lazy"
                decoding="async"
                className="absolute inset-0"
              />
            </div>
          </div>
        </Reveal>
      </section>
    </>
  )
}
