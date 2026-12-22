import { useTranslation } from 'react-i18next'
import type { CVData } from '../types/cv'
import ProfileSection from './sections/ProfileSection'
import ExperienceSection from './sections/ExperienceSection'
import EducationSection from './sections/EducationSection'
import './CV.scss'

export default function CV({ data }: { data: CVData }) {
  const { t } = useTranslation()

  return (
    <main className="cv">
      <ProfileSection
        name={data.name}
        title={data.title}
        contact={data.contact}
        about={data.about}
      />
      <ExperienceSection
        entries={data.experience}
        title={t('sections.experience')}
        technologiesLabel={t('sections.technologies')}
      />
      <EducationSection entries={data.education} title={t('sections.education')} />
    </main>
  )
}
