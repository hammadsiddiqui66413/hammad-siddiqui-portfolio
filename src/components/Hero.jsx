import { m } from 'framer-motion'
import { ArrowDownRight, ArrowDownToLine } from 'lucide-react'
import { hero, personal } from '../data/personal.js'
import { withBase } from '../lib/paths.js'
import Button from './ui/Button.jsx'
import GridGuides from './visuals/GridGuides.jsx'
import RequestSchematic from './visuals/RequestSchematic.jsx'

const EASE = [0.22, 1, 0.36, 1]

export default function Hero() {
  return (
    <section id="overview" aria-labelledby="hero-title" className="relative overflow-hidden border-b border-line">
      <GridGuides />
      {/* soft sage light, top-left */}
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 -left-40 size-[38rem] rounded-full bg-olive/20 blur-[120px]" />

      <div className="container-x relative pt-28 md:pt-36 lg:pt-40">
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2"
        >
          <p className="label">
            <span className="text-sage">(00)</span>
            <span className="mx-2 text-line-strong">/</span>
            {hero.eyebrow}
          </p>
          <p className="label hidden sm:block">{personal.location} — {personal.coordinates}</p>
        </m.div>

        {personal.availability.show && (
          <p className="mt-6 inline-flex items-center gap-2 border border-line-strong px-3 py-1.5 text-xs text-paper-dim">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-sage" />
            {personal.availability.label}
          </p>
        )}

        <div className="mt-10 grid gap-14 lg:mt-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <h1 id="hero-title" className="font-display text-[clamp(2.9rem,7.4vw,6.6rem)] leading-[0.94] tracking-[-0.02em]">
              <span className="sr-only">{personal.name}, {personal.title}. </span>
              {hero.headline.map((line, i) => (
                <span key={line.text} className="block overflow-hidden pb-[0.06em]">
                  <m.span
                    className={`block ${line.accent ? 'italic text-sage' : 'text-paper'}`}
                    initial={{ y: '105%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 1, ease: EASE, delay: 0.15 + i * 0.09 }}
                  >
                    {line.text}
                  </m.span>
                </span>
              ))}
            </h1>

            <m.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.6 }}
              className="mt-10 grid gap-8 md:grid-cols-7"
            >
              <p className="label md:col-span-2 md:pt-1.5">
                <span className="block text-paper">{personal.name}</span>
                <span className="mt-1 block">{personal.title}</span>
              </p>
              <div className="md:col-span-5">
                <p className="text-lg leading-relaxed text-paper-dim">{hero.intro}</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button href="#projects" icon={ArrowDownRight}>Explore My Work</Button>
                  <Button variant="outline" href={withBase(personal.cvPath)} download={personal.cvFileName} icon={ArrowDownToLine}>
                    Download CV
                  </Button>
                </div>
              </div>
            </m.div>
          </div>

          <m.div
            className="w-full max-w-xl lg:col-span-5 lg:max-w-none lg:pt-4"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.45 }}
          >
            <RequestSchematic />
          </m.div>
        </div>

        {/* Fact ledger */}
        <m.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="mt-20 grid grid-cols-2 border-t border-line md:grid-cols-5 lg:mt-24"
        >
          {hero.facts.map((fact, i) => (
            <div
              key={fact.label}
              className={`border-line py-5 pr-4 ${i % 2 === 1 ? 'pl-4 border-l md:pl-5' : ''} ${i > 0 && i % 2 === 0 ? 'md:border-l md:pl-5' : ''} ${i >= 2 ? 'border-t md:border-t-0' : ''} ${i === 4 ? 'col-span-2 md:col-span-1' : ''}`}
            >
              <dt className="label">{fact.label}</dt>
              <dd className="mt-2 text-[0.9375rem] text-paper">{fact.value}</dd>
            </div>
          ))}
        </m.dl>
      </div>
    </section>
  )
}
