import { ArrowUp } from 'lucide-react'
import { personal } from '../data/personal.js'

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-x flex flex-col gap-4 py-8 text-sm text-mute sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {personal.name}. {personal.location}.</p>
        <p className="label hidden md:block">Designed &amp; built with React, Tailwind CSS &amp; Framer Motion</p>
        <a href="#overview" className="group inline-flex items-center gap-2 text-paper-dim transition-colors hover:text-sage">
          Back to top
          <ArrowUp aria-hidden="true" className="size-3.5 transition-transform group-hover:-translate-y-0.5" strokeWidth={1.75} />
        </a>
      </div>
    </footer>
  )
}
