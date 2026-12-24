import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { ArrowDownToLine, Menu, X } from 'lucide-react'
import { navigation } from '../data/navigation.js'
import { personal } from '../data/personal.js'
import { useActiveSection } from '../hooks/useActiveSection.js'
import { useScrolled } from '../hooks/useScrolled.js'
import { withBase } from '../lib/paths.js'

const sectionIds = navigation.flatMap((item) => [item.id, ...(item.match ?? [])])

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const scrolled = useScrolled()
  const activeId = useActiveSection(sectionIds)
  const active = navigation.find((n) => n.id === activeId || n.match?.includes(activeId))?.id
  const toggleRef = useRef(null)
  const panelRef = useRef(null)
  const cvHref = withBase(personal.cvPath)

  // Lock scroll, close on Escape, move focus into the panel and back again.
  useEffect(() => {
    if (!open) return undefined
    const toggle = toggleRef.current
    document.body.style.overflow = 'hidden'
    panelRef.current?.querySelector('a')?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
      if (e.key === 'Tab' && panelRef.current) {
        const focusables = [toggle, ...panelRef.current.querySelectorAll('a')]
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      toggle?.focus({ preventScroll: true })
    }
  }, [open])

  // Close the mobile panel if the viewport grows to desktop size.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 64rem)')
    const onChange = (e) => e.matches && setOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled || open ? 'border-b border-line bg-ink-950/95' : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav aria-label="Primary" className="container-x flex h-16 items-center justify-between gap-6">
        <a href="#overview" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <span aria-hidden="true" className="grid size-7 place-items-center border border-line-strong font-display text-[0.95rem] leading-none text-paper transition-colors group-hover:border-sage">
            HS
          </span>
          <span className="font-mono text-[0.75rem] font-medium tracking-[0.22em] text-paper">{personal.brand}</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navigation.map((item) => {
            const isActive = active === item.id
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative flex items-center gap-2 px-3 py-2 text-[0.8125rem] transition-colors duration-300 ${
                    isActive ? 'text-paper' : 'text-mute hover:text-paper'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`size-1 rounded-full bg-sage transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-0'}`}
                  />
                  {item.label}
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={cvHref}
            download={personal.cvFileName}
            className="group hidden h-9 items-center gap-2 border border-line-strong px-4 text-[0.8125rem] text-paper transition-colors hover:border-sage hover:text-sage sm:inline-flex"
          >
            Download CV
            <ArrowDownToLine aria-hidden="true" className="size-3.5 transition-transform group-hover:translate-y-0.5" strokeWidth={1.75} />
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="grid size-10 place-items-center border border-line-strong text-paper lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-4" strokeWidth={1.75} /> : <Menu className="size-4" strokeWidth={1.75} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            ref={panelRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-16 bottom-0 overflow-y-auto border-t border-line bg-ink-950 lg:hidden"
          >
            <ul className="container-x pt-6">
              {navigation.map((item, i) => (
                <m.li
                  key={item.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="border-b border-line"
                >
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={active === item.id ? 'location' : undefined}
                    className="flex items-baseline justify-between py-4"
                  >
                    <span className={`font-display text-4xl ${active === item.id ? 'text-sage' : 'text-paper'}`}>{item.label}</span>
                    <span className="label">{String(i + 1).padStart(2, '0')}</span>
                  </a>
                </m.li>
              ))}
            </ul>
            <div className="container-x py-8">
              <a
                href={cvHref}
                download={personal.cvFileName}
                onClick={() => setOpen(false)}
                className="inline-flex h-12 w-full items-center justify-center gap-2 bg-sage text-sm font-medium text-ink-950"
              >
                Download CV <ArrowDownToLine aria-hidden="true" className="size-4" strokeWidth={1.75} />
              </a>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  )
}
