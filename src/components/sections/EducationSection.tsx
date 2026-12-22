import type { EducationEntry } from '../../types/cv'
import SectionWrapper from './SectionWrapper'
import './EducationSection.scss'

interface EducationSectionProps {
  entries: EducationEntry[]
  title?: string
}

export default function EducationSection({ entries, title = 'Education' }: EducationSectionProps) {
  return (
    <SectionWrapper id="education" title={title}>
      <ul className="cv-education">
        {entries.map((entry) => (
          <li key={entry.institution} className="cv-education__entry">
            <a href={entry.institutionUrl} className="cv-education__institution">
              {entry.institution}
            </a>
            {' — '}
            {entry.degree}
            <span className="cv-education__period"> ({entry.period})</span>
          </li>
        ))}
      </ul>
    </SectionWrapper>
  )
}
