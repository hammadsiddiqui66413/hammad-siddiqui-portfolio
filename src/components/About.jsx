import { about } from '../data/about.js'
import Reveal from './ui/Reveal.jsx'
import SectionHeader from './ui/SectionHeader.jsx'

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-24 md:py-32">
      <div className="container-x">
        <SectionHeader id="about-title" index="01" label="About" title={['An engineer who works', 'close to the data.']} />

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-3">
            <p className="label">Engineering approach</p>
            <p className="mt-4 max-w-xs font-display text-2xl leading-snug text-paper-dim italic">“{about.principle}”</p>
          </Reveal>

          <div className="space-y-6 lg:col-span-6 lg:col-start-4">
            {about.intro.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className={`leading-relaxed ${i === 0 ? 'text-[1.375rem] text-paper md:text-2xl' : 'text-lg text-paper-dim'}`}>{p}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <ol className="mt-20 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {about.focus.map((item, i) => (
            <Reveal
              as="li"
              key={item.title}
              delay={(i % 3) * 0.06}
              className="group relative bg-ink-950 p-7 md:p-8"
            >
              <span aria-hidden="true" className="absolute top-0 left-0 h-px w-full origin-left scale-x-0 bg-sage transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-x-100" />
              <p className="label text-sage">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="mt-5 text-lg font-medium text-paper">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-mute">{item.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
