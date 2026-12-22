import { useEffect, useState } from 'react'
import { sectionIds, type SectionId } from '../routing/sections'

const anchorThreshold = 96
const bottomTolerance = 2

export function useActiveSection() {
  const [active, setActive] = useState<SectionId>('profile')

  useEffect(() => {
    const sections = sectionIds.flatMap((id) => {
      const element = document.getElementById(id)
      return element ? [{ id, element }] : []
    })
    let frame: number | undefined

    function update() {
      frame = undefined
      const atBottom =
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - bottomTolerance
      let activeId: SectionId = sectionIds[0]
      for (const { id, element } of sections) {
        if (atBottom || element.getBoundingClientRect().top <= anchorThreshold) activeId = id
      }
      setActive(activeId)
    }

    function schedule() {
      frame ??= window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame !== undefined) window.cancelAnimationFrame(frame)
    }
  }, [])

  return active
}
