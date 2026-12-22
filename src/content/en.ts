import type { CVData } from '../types/cv'
import { identity, institutions, publicContact, technologies } from './facts'

const content: CVData = {
  name: identity.name,
  title: 'Senior Software Engineer · Frontend Specialist',
  about:
    'I specialize in frontend engineering and work across the full software development lifecycle, from defining the problem to maintaining software in production.',
  contact: publicContact('Natal, Brazil'),
  experience: [
    {
      id: 'mercado',
      company: 'Mercado Libre',
      role: 'Senior Software Engineer',
      period: 'February 2024–present',
      technologies: technologies.mercado,
      competencies: [
        'Led development from design through initial implementation, building the first version and aligning key technical decisions with the tech lead.',
        'Build accessible, multilingual interfaces for the Marketplace.',
      ],
    },
    {
      id: 'thoughtworks',
      company: 'Thoughtworks',
      role: 'Software Consultant',
      period: 'May 2021–January 2024',
      technologies: technologies.thoughtworks,
      competencies: [
        'Maintained and helped scale a business-critical financial spreadsheet application for a U.S. real estate client.',
        'Helped build a globally distributed mathematical application that used real-time data for a U.S. energy client.',
        'Advised an energy client on technical and business decisions aimed at improving customer retention.',
      ],
    },
    {
      id: 'globo',
      company: 'Globo.com',
      role: 'Smart TV Software Engineer',
      period: 'September 2020–April 2021',
      technologies: technologies.globo,
      competencies: [
        'Co-developed a rendering library for Globoplay’s smart TV app that reduced memory use so older TVs could render the interface.',
        'Co-developed a fallback system to keep Globoplay playback running during peak hours.',
        'Co-developed a shared context that let components read device information without fetching it individually.',
      ],
    },
  ],
  education: [
    { ...institutions.ufrn, degree: 'Bachelor’s degree in Information Technology' },
    { ...institutions.ifrn, degree: 'Technical Diploma in Informatics' },
    { ...institutions.imd, degree: 'Technical Diploma in Web Computing' },
  ],
}

export default content
