import { skills } from '../data/skills.js'
import Reveal from './ui/Reveal.jsx'
import SectionHeader from './ui/SectionHeader.jsx'

// 6-column desktop grid: three categories on the first row, then pairs of wider ones.
const spans = ['lg:col-span-2', 'lg:col-span-2', 'lg:col-span-2', 'lg:col-span-3', 'lg:col-span-3', 'lg:col-span-3', 'lg:col-span-3']

export default function Skills() {
  return (
    <section id="expertise" aria-labelledby="expertise-title" className="border-t border-line py-24 md:py-32">
      <div className="container-x">
        <SectionHeader
          id="expertise-title"
          index="04"
          label="Technical expertise"
          title={['The tools I', 'work with daily.']}
          intro="Grouped by where they sit in an application. No percentages — just what I use in production work."
        />

        <div className="mt-20 grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-6">
          {skills.map((group, i) => (
            <Reveal
              key={group.id}
              delay={(i % 3) * 0.06}
              className={`group bg-ink-950 p-7 transition-colors duration-500 hover:bg-ink-900 md:p-9 ${spans[i] ?? 'lg:col-span-2'} ${i === skills.length - 1 && skills.length % 2 === 1 ? 'md:col-span-2' : ''}`}
            >
              <div className="flex items-baseline justify-between">
                <h3 className="font-display text-[1.75rem] leading-tight text-paper">{group.title}</h3>
                <span className="label text-sage">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <ul className="mt-8">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center justify-between gap-4 border-t border-line py-3 text-paper-dim transition-colors duration-300 group-hover:text-paper">
                    {item}
                    <span aria-hidden="true" className="h-px w-4 bg-line-strong transition-all duration-500 group-hover:w-6 group-hover:bg-sage" />
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
