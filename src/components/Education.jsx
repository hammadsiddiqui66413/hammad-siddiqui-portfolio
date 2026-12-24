import { education } from '../data/education.js'
import Languages from './Languages.jsx'
import Reveal from './ui/Reveal.jsx'
import SectionHeader from './ui/SectionHeader.jsx'

export default function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="py-24 md:py-32">
      <div className="container-x">
        <SectionHeader id="education-title" index="06" label="Education" title={['Foundations in', 'computer science.']} />

        <ol className="mt-16 lg:ml-[25%] lg:pl-2">
          {education.map((e) => (
            <Reveal
              as="li"
              key={e.degree}
              className="grid gap-2 border-b border-line py-7 first:border-t md:grid-cols-12 md:items-baseline md:gap-8"
            >
              <p className="font-mono text-[0.8125rem] text-sage md:col-span-2">{e.period}</p>
              <h3 className="font-display text-[1.75rem] leading-tight text-paper md:col-span-6 md:text-[2rem]">{e.degree}</h3>
              <p className="text-paper-dim md:col-span-4">
                {e.institution}
                <span className="label mt-1 block">{e.location}</span>
              </p>
            </Reveal>
          ))}
        </ol>

        <Languages />
      </div>
    </section>
  )
}
