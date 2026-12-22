export const identity = {
  name: 'Vinícius Ernani',
  email: 'viniciusernanicarvalho@gmail.com',
  github: 'https://github.com/erneani',
  linkedin: 'https://www.linkedin.com/in/vinicius-ernani/',
}

export const institutions = {
  ufrn: {
    institution: 'Universidade Federal do Rio Grande do Norte (UFRN)',
    institutionUrl: 'https://www.ufrn.br/',
    period: '2019–2024',
  },
  ifrn: {
    institution:
      'Instituto Federal de Educação, Ciência e Tecnologia do Rio Grande do Norte (IFRN)',
    institutionUrl: 'https://portal.ifrn.edu.br/',
    period: '2015–2019',
  },
  imd: {
    institution: 'Instituto Metrópole Digital (IMD)',
    institutionUrl: 'https://www.metropoledigital.ufrn.br/portal/',
    period: '2017–2020',
  },
}

export const technologies = {
  mercado: ['React', 'Java (Spring)', 'GitHub Actions', 'Jest', 'React Testing Library'],
  thoughtworks: ['TypeScript', 'JavaScript', 'Node.js', 'React', 'Python', 'Angular', 'Java', 'C#'],
  globo: ['JavaScript', 'React', 'Canvas API', 'Redux', 'GraphQL', 'Cypress', 'Storybook'],
} as const

export function publicContact(location: string) {
  const { email, github, linkedin } = identity
  return { email, github, linkedin, location }
}
