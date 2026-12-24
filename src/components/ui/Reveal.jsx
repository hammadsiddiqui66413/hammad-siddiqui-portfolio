import { m } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1]

/** Fades and lifts content in once, when it scrolls into view. Respects reduced motion via MotionConfig. */
export default function Reveal({ as = 'div', delay = 0, y = 22, className, children, ...rest }) {
  const Component = m[as] ?? m.div
  return (
    <Component
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.8, ease: EASE, delay }}
      className={className}
      {...rest}
    >
      {children}
    </Component>
  )
}
