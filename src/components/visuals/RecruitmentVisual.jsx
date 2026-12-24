/**
 * Fig. 02 — abstract composition for RozeeGPT: applications entering an intelligent layer
 * and leaving as an organised workflow. Deliberately not a screenshot and claims no specific capability.
 */
const strips = [72, 54, 88, 46, 64, 58]
const stages = [
  { label: 'Stage A', bars: [80, 60, 70, 50] },
  { label: 'Stage B', bars: [70, 45, 60] },
  { label: 'Stage C', bars: [55, 40] },
]

function Flow() {
  return (
    <div aria-hidden="true" className="flex items-center gap-1 text-line-strong">
      <span className="h-px w-3 bg-current sm:w-6" />
      <span className="h-px w-1.5 bg-current" />
      <span className="h-px w-1 bg-current" />
      <svg viewBox="0 0 6 10" className="h-2.5 w-1.5 fill-none stroke-current"><path d="M1 1l4 4-4 4" /></svg>
    </div>
  )
}

export default function RecruitmentVisual() {
  return (
    <figure className="relative flex h-full flex-col border border-line bg-ink-900">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <span className="label text-sage">Fig. 02</span>
        <span className="label">Applications → workflow</span>
      </div>

      <div aria-hidden="true" className="relative flex-1 overflow-hidden px-4 py-8 sm:px-8 sm:py-12">
        {/* dotted field */}
        <div className="absolute inset-0 opacity-50 [background-image:radial-gradient(var(--color-line)_1px,transparent_1px)] [background-size:18px_18px]" />

        <div className="relative grid grid-cols-[1fr_auto_auto_auto_1fr] items-center gap-2 sm:gap-4">
          {/* inputs */}
          <div>
            <p className="label mb-3">Input</p>
            <ul className="space-y-2">
              {strips.map((w, i) => (
                <li key={i} className={`flex items-center gap-2 border px-2 py-2 ${i === 2 ? 'border-sage/70 bg-olive-deep/50' : 'border-line bg-ink-950/80'}`}>
                  <span className={`size-3 shrink-0 rounded-full border ${i === 2 ? 'border-sage' : 'border-line-strong'}`} />
                  <span className="flex flex-1 flex-col gap-1">
                    <span className={`block h-1 ${i === 2 ? 'bg-sage/80' : 'bg-line-strong'}`} style={{ width: `${w}%` }} />
                    <span className="block h-1 bg-line" style={{ width: `${w - 22}%` }} />
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <Flow />

          {/* intelligent layer */}
          <div className="flex flex-col items-center">
            <div className="relative grid size-24 place-items-center sm:size-36">
              <span className="absolute inset-0 rounded-full border border-line-strong" />
              <span className="absolute inset-3 animate-orbit rounded-full border border-dashed border-sage/50 sm:inset-4" />
              <span className="absolute inset-7 rounded-full border border-line-strong sm:inset-10" />
              <span className="absolute top-0 left-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 bg-sage" />
              <span className="relative size-3 bg-sage shadow-[0_0_24px_rgba(167,180,142,0.55)]" />
            </div>
            <p className="label mt-3 text-center">Intelligent<br />layer</p>
          </div>

          <Flow />

          {/* organised output */}
          <div>
            <p className="label mb-3">Output</p>
            <ul className="space-y-2">
              {stages.map((s, i) => (
                <li key={s.label} className="border border-line bg-ink-950/80 p-2">
                  <p className="font-mono text-[9px] tracking-[0.14em] text-mute uppercase">{s.label}</p>
                  <div className="mt-2 space-y-1">
                    {s.bars.map((w, j) => (
                      <span key={j} className={`block h-1 ${i === 0 && j === 0 ? 'bg-sage/80' : 'bg-line-strong'}`} style={{ width: `${w}%` }} />
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <figcaption className="border-t border-line px-4 py-3 text-[0.8125rem] text-mute">
        Abstract composition representing recruitment and application workflows — not a product screenshot.
      </figcaption>
    </figure>
  )
}
