import Reveal from './Reveal.jsx'

/**
 * Editorial section heading: a mono index on the left rail, a serif title on the main column.
 * `title` may be an array — the second item is set in italic sage.
 */
export default function SectionHeader({ index, label, title, intro, id }) {
  const [first, second] = Array.isArray(title) ? title : [title]
  return (
    <header className="grid gap-6 border-t border-line pt-6 lg:grid-cols-12 lg:gap-8">
      <p className="label lg:col-span-3">
        <span className="text-sage">{index}</span>
        <span className="mx-2 text-line-strong">/</span>
        {label}
      </p>
      <Reveal className="lg:col-span-9">
        <h2 id={id} className="font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.98] tracking-[-0.015em] text-paper">
          {first}
          {second && (
            <>
              {' '}
              <em className="text-sage">{second}</em>
            </>
          )}
        </h2>
        {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper-dim">{intro}</p>}
      </Reveal>
    </header>
  )
}
