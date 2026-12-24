// Categorised technical skills. No proficiency scores by design.
// Naseeb Networks items were verified against the code Hammad has committed to (Dec 2026).
export const skills = [
  {
    id: 'backend',
    title: 'Backend Development',
    items: [
      'PHP',
      'Laravel Framework',
      'Laravel Queues & Jobs',
      'Twig',
      'RESTful API Design & Integration',
      'Object-Oriented Programming (OOP)',
      'MVC Architecture',
      'Cron Jobs & Scheduled Tasks',
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    items: [
      'ReactJS',
      'Material UI (MUI)',
      'JavaScript',
      'jQuery',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Bootstrap',
      'htmx',
      'Alpine.js',
      'Vite',
      'Responsive UI Development',
    ],
  },
  {
    id: 'data',
    title: 'Database & Search',
    items: ['MySQL', 'MongoDB', 'Apache Solr', 'Database Design', 'SQL Query Optimization'],
  },
  {
    id: 'ai',
    title: 'AI & LLM Integration',
    items: ['OpenAI API', 'Embeddings', 'AI-powered Recruitment Solutions'],
  },
  {
    id: 'integrations',
    title: 'Integrations & Payments',
    items: [
      'JazzCash',
      'Easypaisa',
      'PayFast',
      'WhatsApp API',
      'Google APIs',
      'Webhooks',
      'Mandrill (transactional email)',
      'mPDF, PhpSpreadsheet & PhpWord',
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    items: ['Cloudflare Workers (TypeScript)', 'GitLab CI/CD', 'AWS S3'],
  },
  {
    id: 'tools',
    title: 'Tools & Testing',
    items: ['Git', 'GitHub', 'GitLab', 'Composer', 'Postman', 'PHPUnit', 'Agile Methodologies'],
  },
]

export const practices = [
  { title: 'Backend application development', text: 'Maintainable PHP applications — custom PHP at Naseeb Networks, Laravel at Allied Consultants and Cartlow.' },
  { title: 'REST API design & integration', text: 'Endpoints for React frontends, and integrations with external services.' },
  { title: 'OOP & MVC architecture', text: 'Object-oriented code organised along MVC boundaries so features stay easy to change.' },
  { title: 'Database design & optimization', text: 'Relational MySQL schemas and query tuning for backend workloads, plus MongoDB where it fits.' },
  { title: 'Search with Apache Solr', text: 'Building and tuning Solr-backed search for recruitment data.' },
  { title: 'Third-party service integrations', text: 'WhatsApp API, Google APIs, webhooks and transactional email.' },
  { title: 'Payment gateway integrations', text: 'Integrating JazzCash, Easypaisa and PayFast into application workflows.' },
  { title: 'AI-powered recruitment features', text: 'Building RozeeGPT features on the OpenAI API, including embeddings.' },
  { title: 'Production issue investigation', text: 'Tracing problems in live systems and resolving them to keep platforms stable.' },
  { title: 'Application performance optimization', text: 'Finding backend bottlenecks and improving the processes behind them.' },
  { title: 'CI/CD & release delivery', text: 'Shipping through GitLab CI/CD pipelines across test, QA, beta and live environments.' },
  { title: 'Cross-functional collaboration', text: 'Working with frontend developers, QA engineers, product managers and stakeholders.' },
]
