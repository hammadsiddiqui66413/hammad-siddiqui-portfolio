import { useReducedMotion } from 'framer-motion'

/**
 * Fig. 01 — an architectural drawing of the request path most of the work lives in:
 * client → REST API → Laravel application → MySQL, with integrations branching off.
 * Pure SVG; the travelling pulses are disabled for reduced-motion users.
 */
const node = 'fill-ink-900 stroke-line-strong'
const text = 'fill-paper-dim font-mono text-[10.5px] tracking-[0.06em]'
const sub = 'fill-mute font-mono text-[9px] tracking-[0.12em]'

function Box({ x, y, w, h, label, caption, highlight }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} className={highlight ? 'fill-olive-deep/60 stroke-sage' : node} strokeWidth="1" />
      <text x={x + w / 2} y={y + (caption ? h / 2 - 2 : h / 2 + 3.5)} textAnchor="middle" className={highlight ? 'fill-paper font-mono text-[11px] tracking-[0.06em]' : text}>
        {label}
      </text>
      {caption && (
        <text x={x + w / 2} y={y + h / 2 + 14} textAnchor="middle" className={sub}>
          {caption}
        </text>
      )}
    </g>
  )
}

function Tick({ x, y }) {
  return <path d={`M${x - 5} ${y}H${x + 5}M${x} ${y - 5}V${y + 5}`} className="stroke-line-strong" strokeWidth="1" />
}

export default function RequestSchematic() {
  const reduce = useReducedMotion()
  const spine = 'M220 68 V128 M220 172 V232 M220 328 V388'
  return (
    <figure className="relative border border-line bg-ink-950/70">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <span className="label text-sage">Fig. 01</span>
        <span className="label">Request path</span>
      </div>
      <svg viewBox="0 0 440 480" role="img" aria-labelledby="fig1-title fig1-desc" className="block h-auto w-full">
        <title id="fig1-title">Request path diagram</title>
        <desc id="fig1-desc">
          A client built with ReactJS calls a REST API served by a PHP application, which reads and writes MySQL, queries Apache Solr for search, and connects to AI recruitment features, payment gateways and third-party services.
        </desc>

        {/* drafting ticks */}
        <Tick x={16} y={16} /><Tick x={424} y={16} /><Tick x={16} y={464} /><Tick x={424} y={464} />

        {/* connectors */}
        <path d={spine} className="stroke-line-strong" strokeWidth="1" fill="none" />
        <path id="branch-left" d="M110 262 H68 V172" className="stroke-line-strong" strokeWidth="1" strokeDasharray="3 4" fill="none" />
        <path id="branch-right" d="M330 262 H372 V172" className="stroke-line-strong" strokeWidth="1" strokeDasharray="3 4" fill="none" />
        <path d="M110 302 H68 V388" className="stroke-line-strong" strokeWidth="1" strokeDasharray="3 4" fill="none" />
        <path d="M330 302 H372 V388" className="stroke-line-strong" strokeWidth="1" strokeDasharray="3 4" fill="none" />

        {/* connector labels */}
        <text x="230" y="102" className={sub}>HTTP · JSON</text>
        <text x="230" y="206" className={sub}>ROUTES</text>
        <text x="230" y="362" className={sub}>SQL</text>

        <Box x={150} y={24} w={140} h={44} label="CLIENT · REACTJS" />
        <Box x={150} y={128} w={140} h={44} label="REST API" />
        <Box x={110} y={232} w={220} h={96} label="PHP APPLICATION" caption="MODELS · CONTROLLERS · VIEWS" highlight />
        <Box x={8} y={128} w={120} h={44} label="AI FEATURES" />
        <Box x={312} y={128} w={120} h={44} label="PAYMENTS" />
        <Box x={312} y={388} w={120} h={44} label="THIRD-PARTY" />
        <Box x={8} y={388} w={120} h={44} label="APACHE SOLR" />

        {/* database cylinder */}
        <g>
          <path d="M160 398 V446 A60 10 0 0 0 280 446 V398" className="fill-ink-900 stroke-line-strong" strokeWidth="1" />
          <ellipse cx="220" cy="398" rx="60" ry="10" className="fill-ink-850 stroke-line-strong" strokeWidth="1" />
          <text x="220" y="432" textAnchor="middle" className={text}>MYSQL</text>
        </g>

        {/* node joints */}
        {[[220, 68], [220, 128], [220, 172], [220, 232], [220, 328], [110, 262], [330, 262], [330, 302], [110, 302]].map(([cx, cy]) => (
          <rect key={`${cx}-${cy}`} x={cx - 2} y={cy - 2} width="4" height="4" className="fill-sage" />
        ))}

        {/* travelling pulses */}
        {!reduce && (
          <>
            <circle r="3" className="fill-sage">
              <animateMotion dur="4.2s" repeatCount="indefinite" path="M220 46 V398" keyTimes="0;1" keySplines="0.4 0 0.2 1" calcMode="spline" />
            </circle>
            <circle r="2.5" className="fill-sage-soft">
              <animateMotion dur="5.6s" begin="1.4s" repeatCount="indefinite" path="M330 262 H372 V150" />
            </circle>
            <circle r="2.5" className="fill-sage-soft">
              <animateMotion dur="5.6s" begin="3.2s" repeatCount="indefinite" path="M110 262 H68 V150" />
            </circle>
          </>
        )}
      </svg>
      <figcaption className="border-t border-line px-4 py-3 text-[0.8125rem] leading-relaxed text-mute">
        The shape of most of my work: requests in, dependable behaviour out — with the integrations that make a product useful.
      </figcaption>
    </figure>
  )
}
