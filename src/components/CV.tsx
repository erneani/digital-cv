import { labelsFor } from '../i18n'
import type { CVData, Locale } from '../types/cv'
import ProfileSection from './sections/ProfileSection'
import ExperienceSection from './sections/ExperienceSection'
import EducationSection from './sections/EducationSection'
import './CV.scss'

export default function CV({ data, locale }: { data: CVData; locale: Locale }) {
  const { sections } = labelsFor(locale)

  return (
    <main className="cv" id="cv-content" tabIndex={-1}>
      <ProfileSection
        name={data.name}
        title={data.title}
        contact={data.contact}
        about={data.about}
      />
      <ExperienceSection
        entries={data.experience}
        title={sections.experience}
        technologiesLabel={sections.technologies}
      />
      <EducationSection entries={data.education} title={sections.education} />
    </main>
  )
}
