import type { ExperienceEntry } from '../../types/cv'
import SectionWrapper from './SectionWrapper'
import './ExperienceSection.scss'

interface ExperienceSectionProps {
  entries: ExperienceEntry[]
  title?: string
  technologiesLabel?: string
}

export default function ExperienceSection({
  entries,
  title = 'Experience',
  technologiesLabel = 'Technologies',
}: ExperienceSectionProps) {
  return (
    <SectionWrapper id="experience" title={title}>
      <div className="cv-experience">
        {entries.map((entry) => (
          <article key={entry.id} className="cv-experience__entry">
            <div className="cv-experience__heading">
              <h3 className="cv-experience__company">{entry.company}</h3>
              <span className="cv-experience__period">{entry.period}</span>
            </div>
            <p className="cv-experience__role">{entry.role}</p>
            <ul className="cv-experience__accomplishments">
              {entry.competencies.map((competency) => (
                <li key={competency} className="cv-experience__accomplishment">
                  {competency}
                </li>
              ))}
            </ul>
            <p className="cv-experience__stack">
              <strong>{technologiesLabel}:</strong> {entry.technologies.join(', ')}
            </p>
          </article>
        ))}
      </div>
    </SectionWrapper>
  )
}
