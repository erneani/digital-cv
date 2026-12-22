import type { ReactNode } from 'react'
import type { SectionId } from '../../routing/sections'
import './SectionWrapper.scss'

interface SectionWrapperProps {
  id: SectionId
  title: string
  children: ReactNode
}

export default function SectionWrapper({ id, title, children }: SectionWrapperProps) {
  const titleId = `${id}-title`

  return (
    <section className="cv-section" id={id} tabIndex={-1} aria-labelledby={titleId}>
      <h2 className="cv-section__title" id={titleId}>
        {title}
      </h2>
      {children}
    </section>
  )
}
