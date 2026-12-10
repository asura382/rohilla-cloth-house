import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

interface SectionHeadProps {
  index: string
  eyebrow: string
  title: ReactNode
  copy?: string
  link?: { to: string; label: string }
  className?: string
}

export function SectionHead({ index, eyebrow, title, copy, link, className = '' }: SectionHeadProps) {
  return (
    <div className={`flex flex-col gap-8 md:flex-row md:items-end md:justify-between ${className}`}>
      <div className="max-w-2xl">
        <p className="eyebrow flex items-center gap-3 text-bronze-deep">
          <span>{index}</span>
          <span className="h-px w-7 bg-bronze/60" aria-hidden="true" />
          <span>{eyebrow}</span>
        </p>
        <h2 className="mt-5 text-4xl leading-[1.02] tracking-[-0.01em] text-ink md:text-5xl lg:text-[3.6rem]">
          {title}
        </h2>
        {copy && <p className="mt-5 max-w-xl text-pretty text-stone">{copy}</p>}
      </div>
      {link && (
        <Link to={link.to} className="text-link group shrink-0 text-ink">
          {link.label}
          <ArrowRight
            className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      )}
    </div>
  )
}
