import { useState, useEffect } from 'react'

export function useScrollSpy(sectionIds: string[], offset = 0.3): string {
  const [activeId, setActiveId] = useState(sectionIds[0] || '')

  useEffect(() => {
    const observers: IntersectionObserver[] = []

    sectionIds.forEach((id) => {
      const element = document.getElementById(id)
      if (!element) return

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveId(id)
            }
          })
        },
        { threshold: offset, rootMargin: '-10% 0px -60% 0px' }
      )

      observer.observe(element)
      observers.push(observer)
    })

    return () => {
      observers.forEach((o) => o.disconnect())
    }
  }, [sectionIds, offset])

  return activeId
}
