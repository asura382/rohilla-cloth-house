import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Reveal } from '../Reveal'

const supporting = [
  {
    src: '/images/edit-men.jpg',
    alt: 'Man in an olive bandhgala and ivory kurta by a sandstone colonnade',
    label: 'The bandhgala',
  },
  {
    src: '/images/looks/look-rani.jpg',
    alt: 'Woman in a rose silk saree with a gold zari border in a courtyard',
    label: 'Rose & gold',
  },
]

export function FashionEdit() {
  return (
    <section className="container-x py-24 md:py-32">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-6">
        <Reveal className="lg:col-span-6">
          <Link to="/lookbook" className="group block">
            <div className="media aspect-[4/5]">
              <img
                src="/images/edit-women.jpg"
                alt="Woman in a teal and gold anarkali walking through a sunlit heritage courtyard"
                loading="lazy"
                decoding="async"
                className="transition-transform duration-[1400ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
              />
            </div>
            <div className="mt-4 flex items-center justify-between gap-4">
              <p className="eyebrow text-bronze-deep">04 — The fashion edit</p>
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-stone">
                The courtyard edit
              </p>
            </div>
          </Link>
        </Reveal>

        <div className="flex flex-col gap-10 lg:col-span-6 lg:pt-14">
          <Reveal delay={0.08}>
            <h2 className="text-4xl leading-[1.02] md:text-5xl">
              The edit,
              <br />
              <em className="italic text-bronze-deep">worn</em>.
            </h2>
            <p className="mt-5 max-w-md text-pretty text-[0.95rem] leading-relaxed text-stone">
              A magazine-style selection of pieces styled for real moments — colour,
              texture and the way an outfit sits when it is worn. Explore the looks,
              then come and try them in person.
            </p>
            <Link to="/lookbook" className="text-link mt-7 text-ink">
              Open the lookbook
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-2 gap-4 md:gap-6">
            {supporting.map((image, index) => (
              <Reveal key={image.src} delay={0.12 + index * 0.07}>
                <Link to="/lookbook" className="group block">
                  <div className="media aspect-[3/4]">
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      decoding="async"
                      className="transition-transform duration-[1400ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                  <p className="mt-3 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-stone transition-colors group-hover:text-bronze-deep">
                    {image.label}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
