export interface ContactInfo {
  email: string
  location: string
  github: string
  linkedin: string
}

export interface ExperienceEntry {
  id: string
  company: string
  role: string
  period: string
  competencies: string[]
  technologies: readonly string[]
}

export interface EducationEntry {
  institution: string
  institutionUrl: string
  degree: string
  period: string
}

export interface CVData {
  name: string
  title: string
  contact: ContactInfo
  about: string
  experience: ExperienceEntry[]
  education: EducationEntry[]
}

export type Locale = 'en' | 'pt-br' | 'es'
