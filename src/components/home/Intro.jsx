const FACTS = [
  ['Where', 'Oromia Region, about 350 km southwest of Addis Ababa'],
  ['Elevation', 'Around 1,780 metres, with cool evenings all year'],
  ['Driest months', 'October to April, best for forest and waterfall walks'],
  ['Coffee harvest', 'October to January, when the cherries turn red'],
]

function Intro() {
  return (
    <section className="wrap section">
      <p className="max-w-[24em] font-display text-[clamp(1.75rem,3.6vw,3.375rem)] leading-[1.16] tracking-[-0.01em]">
        Arabica coffee still grows wild in the forests around Jimma. At their
        centre is a market city that was once the seat of a kingdom, with its
        palace standing on the hill above.
      </p>
      <dl className="mt-16 grid gap-x-10 gap-y-8 sm:grid-cols-2 md:mt-24 lg:grid-cols-4">
        {FACTS.map(([term, detail]) => (
          <div key={term}>
            <dt className="font-semibold">{term}</dt>
            <dd className="mt-1 max-w-[28ch] leading-relaxed text-muted">{detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export default Intro
