import { ArrowDownToLine, ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react'
import { contact, personal } from '../data/personal.js'
import { withBase } from '../lib/paths.js'
import Button from './ui/Button.jsx'
import Reveal from './ui/Reveal.jsx'

export default function Contact() {
  const channels = [
    { label: 'Email', value: personal.email, href: `mailto:${personal.email}`, icon: Mail },
    { label: 'Phone', value: personal.phone, href: `tel:${personal.phoneHref}`, icon: Phone },
    { label: 'LinkedIn', value: personal.linkedinLabel, href: personal.linkedin, icon: Linkedin, external: true },
    // Only shown once a GitHub URL is configured in src/data/personal.js
    personal.github && { label: 'GitHub', value: personal.githubLabel || personal.github.replace(/^https?:\/\//, ''), href: personal.github, icon: Github, external: true },
    { label: 'Location', value: personal.location, icon: MapPin },
  ].filter(Boolean)

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden border-t border-line pt-24 pb-16 md:pt-32">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -bottom-60 size-[40rem] rounded-full bg-olive/20 blur-[140px]" />
      <div className="container-x relative">
        <p className="label">
          <span className="text-sage">07</span>
          <span className="mx-2 text-line-strong">/</span>Contact
        </p>
        <Reveal>
          <h2 id="contact-title" className="mt-10 font-display text-[clamp(3.25rem,10vw,9.5rem)] leading-[0.9] tracking-[-0.025em] text-paper">
            {contact.headline[0]}{' '}
            <br />
            <em className="text-sage">{contact.headline[1]}</em>
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-4">
            <p className="text-lg leading-relaxed text-paper-dim">{contact.text}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Button href={`mailto:${personal.email}`} icon={ArrowUpRight}>Start a conversation</Button>
              <Button variant="outline" href={withBase(personal.cvPath)} download={personal.cvFileName} icon={ArrowDownToLine}>
                Download CV
              </Button>
            </div>
          </Reveal>

          <Reveal as="ul" delay={0.1} className="border-t border-line lg:col-span-7 lg:col-start-6">
            {channels.map(({ label, value, href, icon: Icon, external }) => {
              const inner = (
                <>
                  <span className="label w-full shrink-0 sm:w-24">{label}</span>
                  <span className="min-w-0 flex-1 text-lg [overflow-wrap:anywhere] text-paper transition-colors duration-300 group-hover:text-sage md:text-2xl">{value}</span>
                  <Icon aria-hidden="true" className="size-4 shrink-0 text-mute transition-colors group-hover:text-sage" strokeWidth={1.5} />
                </>
              )
              return (
                <li key={label} className="border-b border-line">
                  {href ? (
                    <a
                      href={href}
                      className="group flex flex-wrap items-center gap-x-4 gap-y-1.5 py-5 md:py-6"
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      {inner}
                      {external && <span className="sr-only">(opens in a new tab)</span>}
                    </a>
                  ) : (
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 py-5 md:py-6">{inner}</div>
                  )}
                </li>
              )
            })}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
