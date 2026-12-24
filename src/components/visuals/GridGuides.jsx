/** Faint architectural column guides behind a section. 4 columns on mobile, 12 on desktop. */
export default function GridGuides({ className = '' }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${className}`}>
      <div className="container-x grid h-full grid-cols-4 lg:grid-cols-12">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className={`border-l border-line/60 ${i >= 4 ? 'hidden lg:block' : ''} ${i === 11 || i === 3 ? 'border-r lg:border-r-0' : ''} ${i === 11 ? 'lg:border-r' : ''}`} />
        ))}
      </div>
    </div>
  )
}
