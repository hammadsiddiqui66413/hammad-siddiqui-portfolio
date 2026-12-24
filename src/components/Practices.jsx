import { practices } from '../data/skills.js'
import Reveal from './ui/Reveal.jsx'
import SectionHeader from './ui/SectionHeader.jsx'

export default function Practices() {
  return (
    <section id="practices" aria-labelledby="practices-title" className="relative overflow-hidden border-y border-line bg-olive-deep/25 py-24 md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(var(--color-line)_1px,transparent_1px),linear-gradient(90deg,var(--color-line)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" />
      <div className="container-x relative">
        <SectionHeader
          id="practices-title"
          index="05"
          label="Engineering practices"
          title={['What I actually', 'do, day to day.']}
          intro="Practical capabilities drawn from the work above — the habits behind shipping features that hold up in production."
        />

        <ol className="mt-20 grid md:grid-cols-2 md:gap-x-12 xl:gap-x-20">
          {practices.map((p, i) => (
            <Reveal as="li" key={p.title} delay={(i % 2) * 0.05} className="group relative border-t border-line py-7">
              <span aria-hidden="true" className="absolute -top-px left-0 h-px w-full origin-left scale-x-0 bg-sage transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-x-100" />
              <div className="grid grid-cols-[3rem_1fr] gap-x-4">
                <span className="pt-2 font-mono text-xs text-sage">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="font-display text-[1.75rem] leading-tight text-paper transition-transform duration-500 group-hover:translate-x-1 md:text-[2rem]">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-mute">{p.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
