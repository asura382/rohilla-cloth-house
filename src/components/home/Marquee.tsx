const phrases = [
  'The Festive Edit',
  'Sarees & Lehengas',
  'The Cloth Room',
  'The Lookbook',
  'In Store Now',
]

function Group() {
  return (
    <div className="flex shrink-0 items-center">
      {[0, 1, 2].map((repeat) =>
        phrases.map((phrase) => (
          <span key={`${repeat}-${phrase}`} className="flex items-center">
            <span className="whitespace-nowrap px-7 font-serif text-lg italic text-coffee">
              {phrase}
            </span>
            <span
              className="inline-block size-1.5 rotate-45 border border-bronze/70"
              aria-hidden="true"
            />
          </span>
        )),
      )}
    </div>
  )
}

export function Marquee() {
  return (
    <div className="marquee-paused overflow-hidden border-y border-line bg-cream py-3.5">
      <div className="flex w-max animate-marquee" aria-hidden="true">
        <Group />
        <Group />
      </div>
      <span className="sr-only">
        The Festive Edit, Sarees and Lehengas, The Cloth Room, The Lookbook, In Store Now
      </span>
    </div>
  )
}
