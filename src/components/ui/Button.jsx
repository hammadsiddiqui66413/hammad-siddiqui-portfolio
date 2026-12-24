const base =
  'group inline-flex items-center justify-center gap-2.5 h-12 px-6 text-sm font-medium tracking-[0.01em] transition-colors duration-300 whitespace-nowrap'

const variants = {
  primary: 'bg-sage text-ink-950 hover:bg-sage-soft',
  outline: 'border border-line-strong text-paper hover:border-sage hover:text-sage',
  quiet: 'h-auto px-0 text-paper hover:text-sage',
}

/** Anchor styled as a button. Pass `icon` (a Lucide component) to render a trailing icon. */
export default function Button({ variant = 'primary', icon: Icon, className = '', children, ...props }) {
  return (
    <a className={`${base} ${variants[variant]} ${className}`} {...props}>
      <span>{children}</span>
      {Icon && (
        <Icon
          aria-hidden="true"
          className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
          strokeWidth={1.75}
        />
      )}
    </a>
  )
}
