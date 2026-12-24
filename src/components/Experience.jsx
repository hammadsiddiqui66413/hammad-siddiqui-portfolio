import { experience } from '../data/experience.js'
import Reveal from './ui/Reveal.jsx'
import SectionHeader from './ui/SectionHeader.jsx'

function Node({ current }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute top-[0.55rem] -left-[5px] size-[9px] ${current ? 'animate-pulse-node bg-sage' : 'border border-line-strong bg-ink-950'}`}
    />
  )
}

function Entry({ job, compact }) {
  return (
    <li className="relative grid md:grid-cols-12 md:gap-8">
      <div className="hidden md:col-span-3 md:block md:pt-1 md:text-right">
        <p className="font-mono text-[0.8125rem] text-paper">{job.period}</p>
        <p className="label mt-1.5">{job.location}</p>
      </div>

      <Reveal className={`relative border-l border-line pl-7 md:col-span-9 md:pl-10 ${compact ? 'pb-10' : 'pb-16'}`}>
        <Node current={job.current} />
        <p className="font-mono text-[0.8125rem] text-paper md:hidden">{job.period}</p>
        <div className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1 md:mt-0">
          <h3 className={`font-display leading-tight text-paper ${compact ? 'text-2xl md:text-3xl' : 'text-3xl md:text-[2.75rem]'}`}>
            {job.company}
          </h3>
          {job.current && <span className="label text-sage">Current</span>}
        </div>
        <p className="mt-2 text-paper-dim">
          {job.role}
          {job.project && (
            <>
              <span className="mx-2 text-line-strong">·</span>
              <span className="text-mute">{job.project}</span>
            </>
          )}
        </p>
        <ul className={`mt-5 grid gap-2.5 ${compact ? '' : 'lg:grid-cols-2 lg:gap-x-10'}`}>
          {job.responsibilities.map((r) => (
            <li key={r} className={`flex gap-3 leading-relaxed ${compact ? 'text-[0.9375rem] text-mute' : 'text-paper-dim'}`}>
              <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-line-strong" />
              {r}
            </li>
          ))}
        </ul>
        {job.stack?.length > 0 && (
          <p className="mt-5 font-mono text-[0.72rem] leading-relaxed tracking-[0.04em] text-mute">
            <span className="text-sage">Stack</span>
            <span className="mx-2 text-line-strong">/</span>
            {job.stack.join(' · ')}
          </p>
        )}
      </Reveal>
    </li>
  )
}

export default function Experience() {
  const primary = experience.filter((j) => j.tier === 'primary')
  const earlier = experience.filter((j) => j.tier === 'earlier')
  return (
    <section id="experience" aria-labelledby="experience-title" className="py-24 md:py-32">
      <div className="container-x">
        <SectionHeader
          id="experience-title"
          index="03"
          label="Experience"
          title={['A steady line of', 'production work.']}
          intro="From frontend pages in early 2021 to backend systems for e-commerce, retail distribution and AI-powered recruitment today."
        />

        <ol className="mt-20" aria-label="Employment history">
          {primary.map((job) => <Entry key={job.id} job={job} />)}
        </ol>

        {earlier.length > 0 && (
          <>
            <div className="grid md:grid-cols-12 md:gap-8">
              <p className="label pb-8 md:col-span-3 md:text-right">Earlier</p>
            </div>
            <ol aria-label="Earlier roles">
              {earlier.map((job) => <Entry key={job.id} job={job} compact />)}
            </ol>
          </>
        )}
      </div>
    </section>
  )
}
