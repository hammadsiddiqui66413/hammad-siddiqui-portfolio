import { languages } from '../data/education.js'
import Reveal from './ui/Reveal.jsx'

export default function Languages() {
  return (
    <div className="mt-24 grid grid-cols-1 gap-6 border-t border-line pt-6 lg:grid-cols-12 lg:gap-8" aria-labelledby="languages-title">
      <p className="label lg:col-span-3">
        <span aria-hidden="true" className="text-sage">06.1</span>
        <span aria-hidden="true" className="mx-2 text-line-strong">/</span>
        <span id="languages-title" role="heading" aria-level="3">Languages</span>
      </p>
      <Reveal as="ul" className="grid gap-px bg-line sm:grid-cols-3 lg:col-span-9">
        {languages.map((l) => (
          <li key={l.name} className="flex items-baseline justify-between gap-4 bg-ink-950 py-4 sm:flex-col sm:items-start sm:gap-1 sm:px-6 sm:first:pl-0">
            <span className="font-display text-3xl text-paper">{l.name}</span>
            <span className="label">{l.level}</span>
          </li>
        ))}
      </Reveal>
    </div>
  )
}
