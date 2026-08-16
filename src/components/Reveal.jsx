import { useInView } from '../hooks/useInView.js'

export function Reveal({ children, className = '', delay = 0 }) {
  const [setNode, visible] = useInView()

  return (
    <div
      ref={setNode}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

export function Container({ children, className = '' }) {
  return <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`}>{children}</div>
}

export function SectionLabel({ children, light = false }) {
  return (
    <p
      className={`mb-3 text-[11px] font-medium tracking-[0.28em] uppercase ${
        light ? 'text-gold-soft' : 'text-gold'
      }`}
    >
      {children}
    </p>
  )
}
