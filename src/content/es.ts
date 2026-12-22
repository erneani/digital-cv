import type { CVData } from '../types/cv'
import { identity, institutions, publicContact, technologies } from './facts'

const content: CVData = {
  name: identity.name,
  title: 'Ingeniero de software sénior · Especialista en frontend',
  about:
    'Me especializo en ingeniería frontend y trabajo en todo el ciclo de desarrollo de software, desde la definición del problema hasta el mantenimiento en producción.',
  contact: publicContact('Natal, Brasil'),
  experience: [
    {
      id: 'mercado',
      company: 'Mercado Libre',
      role: 'Ingeniero de software sénior',
      period: 'feb. de 2024–actualidad',
      technologies: technologies.mercado,
      competencies: [
        'Lideré el desarrollo desde el diseño hasta la implementación inicial. Construí la primera versión y acordé las decisiones técnicas clave con quien lideraba el equipo técnico.',
        'Desarrollo interfaces accesibles y multilingües para el marketplace.',
      ],
    },
    {
      id: 'thoughtworks',
      company: 'Thoughtworks',
      role: 'Consultor de software',
      period: 'may. de 2021–ene. de 2024',
      technologies: technologies.thoughtworks,
      competencies: [
        'Mantuve y ayudé a escalar una aplicación de hojas de cálculo financieras crítica para las operaciones de un cliente del sector inmobiliario en Estados Unidos.',
        'Ayudé a desarrollar una aplicación matemática distribuida globalmente que utilizaba datos en tiempo real para un cliente del sector energético de Estados Unidos.',
        'Asesoré a un cliente del sector energético en decisiones técnicas y de negocio orientadas a mejorar la retención de clientes.',
      ],
    },
    {
      id: 'globo',
      company: 'Globo.com',
      role: 'Ingeniero de software para televisores inteligentes',
      period: 'sept. de 2020–abr. de 2021',
      technologies: technologies.globo,
      competencies: [
        'Colaboré en el desarrollo de una biblioteca de renderizado para Globoplay en televisores inteligentes. Redujo el consumo de memoria y permitió mostrar la interfaz en modelos más antiguos.',
        'Colaboré en el desarrollo de un mecanismo de respaldo para mantener la reproducción de Globoplay durante las horas de mayor demanda.',
        'Ayudé a desarrollar un contexto compartido que permitía a los componentes acceder a la información del dispositivo sin consultarla por separado.',
      ],
    },
  ],
  education: [
    { ...institutions.ufrn, degree: 'Grado universitario en Tecnología de la Información' },
    { ...institutions.ifrn, degree: 'Título técnico en Informática' },
    { ...institutions.imd, degree: 'Título técnico en Informática para Internet' },
  ],
}

export default content
