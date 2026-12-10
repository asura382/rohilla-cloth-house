import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <section className="container-x flex min-h-[62vh] flex-col items-start justify-center py-20 md:py-28">
      <p className="text-[clamp(4.5rem,12vw,9rem)] font-serif leading-none tracking-[-0.03em] text-bronze-deep/25">
        404
      </p>
      <h1 className="mt-2 max-w-2xl text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.02]">
        This page has slipped <em className="italic text-bronze-deep">off the rail</em>.
      </h1>
      <p className="mt-5 max-w-md leading-relaxed text-stone">
        The link you followed may be old, or the page may have moved. Everything in the
        current edit is a step away.
      </p>
      <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
        <Link to="/collections" className="btn btn-primary">
          View the collections
          <ArrowRight className="size-4" strokeWidth={1.6} aria-hidden="true" />
        </Link>
        <Link to="/" className="text-link text-stone hover:text-ink">
          Back to home
        </Link>
      </div>
    </section>
  )
}
