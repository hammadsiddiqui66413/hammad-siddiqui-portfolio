/**
 * Fig. 03 — abstract composition for Retailync: an inventory matrix feeding sales activity
 * along a distribution route. Not a screenshot; no data is implied.
 */
const cells = '1101011101100111011010110111001101101110'.split('').map(Number)
const bars = [38, 52, 44, 66, 58, 74, 62, 80, 70, 88]
const route = ['Inventory', 'Orders', 'Distribution']

export default function DistributionVisual() {
  return (
    <figure className="relative flex h-full flex-col border border-line bg-ink-900">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <span className="label text-sage">Fig. 03</span>
        <span className="label">Stock → sale</span>
      </div>

      <div aria-hidden="true" className="flex flex-1 flex-col justify-center gap-8 px-4 py-8 sm:px-8">
        <div className="grid grid-cols-2 gap-6">
          <div>
            <p className="label mb-3">Inventory</p>
            <div className="grid grid-cols-8 gap-1">
              {cells.map((on, i) => (
                <span key={i} className={`aspect-square border ${on ? (i % 7 === 3 ? 'border-sage bg-sage/70' : 'border-line-strong bg-ink-800') : 'border-line'}`} />
              ))}
            </div>
          </div>
          <div className="flex flex-col">
            <p className="label mb-3">Sales</p>
            <div className="flex flex-1 items-end gap-1 border-b border-line-strong">
              {bars.map((h, i) => (
                <span key={i} className={`flex-1 ${i === bars.length - 1 ? 'bg-sage/80' : 'bg-line-strong'}`} style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center">
          {route.map((step, i) => (
            <div key={step} className={`flex items-center ${i < route.length - 1 ? 'flex-1' : ''}`}>
              <span className="flex items-center gap-2">
                <span className={`size-2.5 border ${i === route.length - 1 ? 'border-sage bg-sage' : 'border-line-strong bg-ink-950'}`} />
                <span className="font-mono text-[9.5px] tracking-[0.14em] text-mute uppercase">{step}</span>
              </span>
              {i < route.length - 1 && <span className="mx-3 h-px flex-1 bg-[repeating-linear-gradient(90deg,var(--color-line-strong)_0_4px,transparent_4px_8px)]" />}
            </div>
          ))}
        </div>
      </div>

      <figcaption className="border-t border-line px-4 py-3 text-[0.8125rem] text-mute">
        Abstract composition representing inventory and sales operations — not a product screenshot.
      </figcaption>
    </figure>
  )
}
