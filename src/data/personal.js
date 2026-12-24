/**
 * Personal & contact details — single source of truth for the website AND the generated CV.
 * Leave optional fields as '' (empty string) to hide them everywhere.
 */
export const personal = {
  name: 'M. Hammad Siddiqui',
  brand: 'HAMMAD SIDDIQUI',
  title: 'Software Engineer',
  experience: '5+ years',
  location: 'Lahore, Pakistan',
  coordinates: '31.55° N · 74.34° E',

  email: 'hammadsiddiqui66413@gmail.com',
  phone: '+92 333 454 1761',
  phoneHref: '+923334541761',
  linkedin: 'https://www.linkedin.com/in/m-hammad-siddiqui-31a14b213',
  linkedinLabel: 'linkedin.com/in/m-hammad-siddiqui',

  // Set to '' to hide GitHub everywhere.
  github: 'https://github.com/hammadsiddiqui66413',
  githubLabel: 'github.com/hammadsiddiqui66413',

  // Path inside /public — resolved against Vite's BASE_URL at runtime.
  cvPath: 'cv/M-Hammad-Siddiqui-CV.pdf',
  cvFileName: 'M-Hammad-Siddiqui-CV.pdf',

  // ── CONFIGURABLE: availability badge is hidden unless show is true.
  availability: { show: false, label: 'Open to new opportunities' },

  positioning: [
    'Software Engineer',
    'Backend Development',
    'Laravel & PHP',
    'REST API Engineering',
    'AI-Powered Recruitment Solutions',
  ],

  summary: [
    'Software Engineer with 5+ years of experience developing scalable web applications using PHP, Laravel, ReactJS, JavaScript, and MySQL.',
    'Experienced in building REST APIs, integrating third-party services and payment gateways (JazzCash, Easypaisa, PayFast), building search with Apache Solr, optimizing SQL queries, and delivering production-ready features for recruitment, e-commerce, and enterprise platforms.',
    'Strong problem solver with hands-on experience in AI-powered recruitment solutions built on the OpenAI API, backend architecture, application performance optimization, and cross-functional collaboration.',
  ],
}

export const hero = {
  eyebrow: 'Software Engineer — Backend & Product',
  // Each entry renders on its own line; `accent` lines are set in italic sage.
  headline: [
    { text: 'Building reliable' },
    { text: 'software.' },
    { text: 'Solving complex', accent: true },
    { text: 'problems.', accent: true },
  ],
  intro:
    "I'm a Software Engineer with 5+ years of experience building web applications, developing backend systems and delivering production-ready solutions. My work spans PHP, Laravel, ReactJS, MySQL and Solr, and AI-powered recruitment platforms built on the OpenAI API.",
  facts: [
    { label: 'Role', value: 'Software Engineer' },
    { label: 'Experience', value: '5+ years' },
    { label: 'Based in', value: 'Lahore, Pakistan' },
    { label: 'Core stack', value: 'PHP & Laravel' },
    { label: 'Current focus', value: 'AI-powered product development' },
  ],
}

export const contact = {
  headline: ["Let's build", 'something meaningful.'],
  text: "Have a software engineering challenge, a product idea or an opportunity to collaborate? Let's connect and discuss how to turn it into a reliable solution.",
}
