import { useId, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { ArrowUpRight, Minus, Plus } from 'lucide-react'
import Reveal from './ui/Reveal.jsx'
import RecruitmentVisual from './visuals/RecruitmentVisual.jsx'
import DistributionVisual from './visuals/DistributionVisual.jsx'

const visuals = { recruitment: RecruitmentVisual, distribution: DistributionVisual }
const PREVIEW_COUNT = 3

export default function ProjectCard({ project, index }) {
  const [open, setOpen] = useState(false)
  const detailsId = useId()
  const Visual = visuals[project.visual]
  const { featured } = project
  const preview = project.contributions.slice(0, PREVIEW_COUNT)
  const rest = project.contributions.slice(PREVIEW_COUNT)
  const number = String(index + 1).padStart(2, '0')

  return (
    <Reveal as="article" aria-labelledby={`${project.id}-title`} className="border-t border-line pt-6">
      {/* meta rail */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <span className="label text-sage">{number}</span>
        {featured && <span className="label border border-sage/60 px-2 py-0.5 text-sage">Featured</span>}
        <span className="label">{project.organization}</span>
        <span className="label">{project.period}</span>
        <span className="label ml-auto hidden sm:inline">{project.category}</span>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-8">
        {Visual && (
          <div className={featured ? 'lg:col-span-7' : 'lg:col-span-5 lg:col-start-8 lg:row-start-1'}>
            <Visual />
          </div>
        )}

        <div className={featured ? 'lg:col-span-5' : 'lg:col-span-6 lg:row-start-1'}>
          <h3
            id={`${project.id}-title`}
            className={`font-display leading-[0.95] tracking-[-0.02em] text-paper ${featured ? 'text-[clamp(3.25rem,7vw,6rem)]' : 'text-[clamp(2.75rem,5.5vw,4.5rem)]'}`}
          >
            {project.name}
          </h3>
          <p className="mt-5 text-xl leading-relaxed text-paper">{project.description}</p>

          <dl className="mt-8 space-y-6">
            <div>
              <dt className="label">My role</dt>
              <dd className="mt-2 text-paper-dim">{project.role}</dd>
            </div>
            <div>
              <dt className="label">Contributions</dt>
              <dd className="mt-3">
                <ul className="space-y-2.5">
                  {preview.map((c) => (
                    <li key={c} className="flex gap-3 leading-relaxed text-paper-dim">
                      <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-sage" />
                      {c}
                    </li>
                  ))}
                </ul>
                <AnimatePresence initial={false}>
                  {open && (
                    <m.ul
                      id={detailsId}
                      key="more"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      {rest.map((c) => (
                        <li key={c} className="flex gap-3 pt-2.5 leading-relaxed text-paper-dim">
                          <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-sage" />
                          {c}
                        </li>
                      ))}
                    </m.ul>
                  )}
                </AnimatePresence>
                {rest.length > 0 && (
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={open ? detailsId : undefined}
                    onClick={() => setOpen((v) => !v)}
                    className="mt-4 inline-flex items-center gap-2 text-sm text-sage transition-colors hover:text-sage-soft"
                  >
                    {open ? <Minus className="size-3.5" aria-hidden="true" /> : <Plus className="size-3.5" aria-hidden="true" />}
                    {open ? 'Show fewer contributions' : `Show all ${project.contributions.length} contributions`}
                  </button>
                )}
              </dd>
            </div>
            <div>
              <dt className="label">Technologies</dt>
              <dd className="mt-3">
                <ul className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <li key={t} className="border border-line-strong px-2.5 py-1 font-mono text-[0.72rem] text-paper-dim">{t}</li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>

          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-10 inline-flex items-center gap-3 border-b border-line-strong pb-1.5 text-paper transition-colors hover:border-sage hover:text-sage"
            >
              {project.urlLabel || 'Visit project'}
              <ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.75} />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </Reveal>
  )
}
