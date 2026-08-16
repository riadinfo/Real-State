import { useEffect, useState } from 'react'

export function useInView(options = {}) {
  const [node, setNode] = useState(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!node) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.16, ...options },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [node, options.threshold])

  return [setNode, visible]
}
