import { Link } from 'react-router-dom'

interface WordmarkProps {
  tone?: 'dark' | 'light'
  size?: 'sm' | 'md' | 'lg'
  asLink?: boolean
}

const sizes = {
  sm: { first: 'text-[1.05rem] tracking-[0.24em]', second: 'text-[0.44rem] tracking-[0.4em]' },
  md: { first: 'text-[1.3rem] tracking-[0.2em]', second: 'text-[0.5rem] tracking-[0.38em]' },
  lg: { first: 'text-[1.9rem] tracking-[0.18em]', second: 'text-[0.62rem] tracking-[0.42em]' },
}

export function Wordmark({ tone = 'dark', size = 'md', asLink = true }: WordmarkProps) {
  const s = sizes[size]
  const content = (
    <span className="inline-flex flex-col items-start leading-none">
      <span className={`font-serif ${s.first}`}>{'ROHILLA'}</span>
      <span className={`mt-1.5 flex w-full items-center gap-2 ${tone === 'light' ? 'text-ivory/70' : 'text-coffee'}`}>
        <span className="h-px w-3 bg-current opacity-60" aria-hidden="true" />
        <span className={`font-sans font-bold uppercase ${s.second}`}>Cloth House</span>
      </span>
    </span>
  )

  if (!asLink) {
    return <span className={tone === 'light' ? 'text-ivory' : 'text-ink'}>{content}</span>
  }

  return (
    <Link
      to="/"
      aria-label="Rohilla Cloth House — home"
      className={`inline-block transition-opacity duration-300 hover:opacity-75 ${
        tone === 'light' ? 'text-ivory' : 'text-ink'
      }`}
    >
      {content}
    </Link>
  )
}
