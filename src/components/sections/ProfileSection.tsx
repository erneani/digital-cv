import type { ContactInfo } from '../../types/cv'
import './ProfileSection.scss'

interface ProfileSectionProps {
  name: string
  title: string
  contact: ContactInfo
  about: string
}

export default function ProfileSection({ name, title, contact, about }: ProfileSectionProps) {
  return (
    <section className="cv-profile" id="profile" tabIndex={-1} aria-labelledby="cv-name">
      <h1 className="cv-profile__name" id="cv-name">
        {name}
      </h1>
      <p className="cv-profile__role">{title}</p>
      <address className="cv-profile__contact">
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
        <span>{contact.location}</span>
        <a href={contact.github}>GitHub</a>
        <a href={contact.linkedin}>LinkedIn</a>
      </address>
      <p className="cv-profile__intro">{about}</p>
    </section>
  )
}
