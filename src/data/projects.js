/**
 * Selected projects. To add one, append an object with the same shape.
 * - url: '' hides the external link.
 * - visual: 'recruitment' | 'distribution' | 'none' — selects the abstract CSS composition.
 */
export const projects = [
  {
    id: 'rozeegpt',
    name: 'RozeeGPT',
    featured: true,
    organization: 'Naseeb Networks',
    period: 'Nov 2024 – Present',
    category: 'AI-powered recruitment',
    description:
      'An AI-powered recruitment solution designed to improve recruitment and application workflows.',
    role: 'PHP Developer — backend features, APIs, integrations and production stability.',
    contributions: [
      'Developing and maintaining backend features using PHP and MySQL.',
      'Implementing AI-powered recruitment features with the OpenAI API, including embeddings.',
      'Building and optimizing search with Apache Solr.',
      'Designing and integrating REST APIs.',
      'Integrating payment gateways (JazzCash, Easypaisa, PayFast) and services such as the WhatsApp API and Google APIs.',
      'Building React interfaces with Material UI.',
      'Optimizing SQL queries and backend logic.',
      'Investigating and resolving production issues.',
      'Collaborating with frontend developers, QA engineers and product managers.',
    ],
    tech: ['PHP', 'MySQL', 'Apache Solr', 'OpenAI API', 'REST APIs', 'ReactJS', 'Material UI', 'WhatsApp API', 'Cloudflare Workers', 'GitLab CI/CD'],
    url: 'https://www.rozee.pk/',
    urlLabel: 'Visit rozee.pk',
    visual: 'recruitment',
  },
  {
    id: 'retailync',
    name: 'Retailync',
    featured: false,
    organization: 'Allied Consultants',
    period: 'Dec 2023 – Oct 2024',
    category: 'Sales & distribution',
    description:
      'A sales and distribution platform developed to support retail business operations.',
    role: 'PHP Laravel Developer — backend modules, business workflows and performance.',
    contributions: [
      'Developed backend modules.',
      'Implemented APIs and business workflows for inventory and sales operations.',
      'Optimized SQL queries and backend processes.',
      'Worked with stakeholders to deliver production-ready features.',
      'Investigated and resolved production issues.',
    ],
    tech: ['PHP', 'Laravel', 'MySQL', 'REST APIs'],
    // ── CONFIGURABLE: external URL not provided.
    url: '',
    urlLabel: '',
    visual: 'distribution',
  },
]
