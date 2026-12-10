import { MessageCircle, Shirt, Sparkles, UserRoundCheck } from 'lucide-react'
import { Reveal } from '../Reveal'

const benefits = [
  {
    icon: Shirt,
    title: 'Explore in person',
    copy: 'See the cloth in daylight and feel how a piece falls before you decide.',
  },
  {
    icon: Sparkles,
    title: 'Discover styles',
    copy: 'Ethnic, occasion and everyday rails brought together in one showroom.',
  },
  {
    icon: UserRoundCheck,
    title: 'Personal assistance',
    copy: 'Talk through an occasion; the selection stays unhurried and in person.',
  },
  {
    icon: MessageCircle,
    title: 'Easy enquiries',
    copy: 'Message on WhatsApp or call ahead — simple ways to ask about a piece.',
  },
]

export function Benefits() {
  return (
    <section className="border-y border-line bg-cream/60">
      <div className="container-x grid gap-12 py-20 md:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal>
          <p className="eyebrow flex items-center gap-3 text-bronze-deep">
            <span className="rule" aria-hidden="true" />
            06 — Why visit
          </p>
          <h2 className="mt-6 text-4xl leading-[1.03] md:text-5xl">
            Why visit <em className="italic text-bronze-deep">us</em>?
          </h2>
          <p className="mt-5 max-w-sm text-pretty text-[0.92rem] leading-relaxed text-stone">
            A website can show you the edit. The showroom lets you feel it — the weight,
            the fall, the colour in real light.
          </p>
        </Reveal>

        <div className="grid gap-8 sm:grid-cols-2 sm:gap-10">
          {benefits.map((benefit, index) => (
            <Reveal key={benefit.title} delay={index * 0.06}>
              <benefit.icon className="size-5 text-bronze-deep" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="mt-4 font-serif text-xl leading-tight">{benefit.title}</h3>
              <p className="mt-2 max-w-[32ch] text-sm leading-relaxed text-stone">{benefit.copy}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
