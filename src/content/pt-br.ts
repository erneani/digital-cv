import type { CVData } from '../types/cv'
import { identity, institutions, publicContact, technologies } from './facts'

const content: CVData = {
  name: identity.name,
  title: 'Engenheiro de Software Sênior · Especialista em Frontend',
  about:
    'Sou especialista em engenharia frontend e atuo em todo o ciclo de desenvolvimento de software, da definição do problema à manutenção em produção.',
  contact: publicContact('Natal, Brasil'),
  experience: [
    {
      id: 'mercado',
      company: 'Mercado Livre',
      role: 'Engenheiro de Software Sênior',
      period: 'fev. de 2024–presente',
      technologies: technologies.mercado,
      competencies: [
        'Liderei o desenvolvimento desde a concepção até a implementação inicial. Desenvolvi a primeira versão e alinhei as principais decisões técnicas com a liderança técnica.',
        'Desenvolvo interfaces acessíveis e multilíngues para o marketplace.',
      ],
    },
    {
      id: 'thoughtworks',
      company: 'Thoughtworks',
      role: 'Consultor de Software',
      period: 'mai. de 2021–jan. de 2024',
      technologies: technologies.thoughtworks,
      competencies: [
        'Mantive e ajudei a escalar uma aplicação de planilhas financeiras essencial para a operação de um cliente do setor imobiliário nos EUA.',
        'Ajudei a desenvolver uma aplicação matemática distribuída globalmente que usava dados em tempo real para um cliente do setor de energia nos EUA.',
        'Assessorei um cliente do setor de energia em decisões técnicas e de negócio voltadas à retenção de clientes.',
      ],
    },
    {
      id: 'globo',
      company: 'Globo.com',
      role: 'Engenheiro de Software para Smart TVs',
      period: 'set. de 2020–abr. de 2021',
      technologies: technologies.globo,
      competencies: [
        'Desenvolvi em equipe uma biblioteca de renderização para o app do Globoplay em smart TVs. Ela reduziu o consumo de memória e permitiu que TVs mais antigas exibissem a interface.',
        'Ajudei a desenvolver um mecanismo de fallback para manter a reprodução do Globoplay nos horários de pico.',
        'Ajudei a desenvolver um contexto compartilhado que permitia aos componentes acessar informações do dispositivo sem buscá-las individualmente.',
      ],
    },
  ],
  education: [
    { ...institutions.ufrn, degree: 'Bacharelado em Tecnologia da Informação' },
    { ...institutions.ifrn, degree: 'Técnico em Informática' },
    { ...institutions.imd, degree: 'Técnico em Informática para Internet' },
  ],
}

export default content
