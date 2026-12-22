import { useId, type ReactNode } from 'react'
import './SectionWrapper.scss'

interface SectionWrapperProps {
  title: string
  children: ReactNode
}

export default function SectionWrapper({ title, children }: SectionWrapperProps) {
  const titleId = useId()

  return (
    <section className="cv-section" aria-labelledby={titleId}>
      <h2 className="cv-section__title" id={titleId}>
        {title}
      </h2>
      {children}
    </section>
  )
}
