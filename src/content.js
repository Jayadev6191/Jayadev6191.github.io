// All site copy lives here, sourced from Jay's resume (Dec 2026).

export const profile = {
  name: 'Jayadev Akkiraju',
  initials: 'JA',
  title: 'Principal Staff Software Engineer',
  company: 'Palo Alto Networks',
  location: 'San Francisco Bay Area',
  headline: 'I build the platforms and AI-native systems that help engineering teams ship with confidence.',
  summary:
    'Principal Staff Software Engineer at Palo Alto Networks with 11+ years building large-scale enterprise software. I lead architecture for Endpoint Management in Strata Cloud Manager, set technical direction across product, backend, UX and QA, and am now focused on AI-native engineering, building LLM-powered products where models interpret intent and validated, testable code makes the decisions that matter.',
  email: 'jaidev.akkiraju@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/jayadev-akkiraju-b947576a/',
    github: 'https://github.com/Jayadev6191',
    youtube: 'https://www.youtube.com/channel/UCrHTBHBS9vZIFHxThU_S2kw',
  },
  // Where the "full resume" button points. Swap for '/resume.pdf' once a PDF is in public/.
  resume: 'https://www.linkedin.com/in/jayadev-akkiraju-b947576a/',
};

export const experience = [
  {
    role: 'Principal Staff Software Engineer',
    company: 'Palo Alto Networks',
    period: 'Sep 2024 – Present',
    summary:
      'Lead architecture and end-to-end delivery for Endpoint Management (EPM) in Strata Cloud Manager.',
  },
  {
    role: 'Senior Software Engineer',
    company: 'Splunk',
    period: 'Nov 2019 – Sep 2024',
    summary:
      'Built Splunk Data Manager, automating cloud data ingestion into the Splunk platform for AWS and Azure administrators.',
  },
  {
    role: 'Senior Software Engineer',
    company: 'BYTON',
    period: 'Apr 2019 – Nov 2019',
    summary:
      'Built a diagnostics web app for vehicle technicians with React and Node.js, including admin and content-management workflows.',
  },
  {
    role: 'Software Engineer',
    company: 'Yahoo',
    period: 'Mar 2017 – Apr 2019',
    summary:
      'Led frontend development of the GDPR compliance portal that lets users worldwide manage data-privacy requests.',
  },
  {
    role: 'Software Engineer',
    company: 'Brocade',
    period: 'Aug 2015 – Mar 2017',
    summary:
      'Modernized a legacy YUI client to React and co-created a shared component library with D3.js visualizations used across teams.',
  },
];

// Projects section. Groups render in this order and empty groups are hidden,
// so the AI group appears as soon as the first AI project is added.
export const projectGroups = [
  { id: 'ai', title: 'AI projects', blurb: 'Products and experiments built with LLMs and agents.' },
  { id: 'platform', title: 'Platform engineering', blurb: 'The kinds of systems I design and lead.' },
];

// To add a project, append an entry like this. Only group, title and body are required.
// {
//   group: 'ai',
//   title: 'Project name',
//   body: 'One or two sentences on what it does and why it is interesting.',
//   status: 'Live',                 // e.g. 'Live', 'In progress', 'Prototype'
//   stack: ['TypeScript', 'Claude API', 'RAG'],
//   links: { demo: 'https://...', repo: 'https://github.com/...', writeup: 'https://...' },
// },
export const projects = [
  // AI projects
  {
    group: 'ai',
    title: 'Conversational mortgage planner',
    body: 'Describe a loan in chat or upload statements, and get payoff schedules and what-if comparisons. The LLM interprets; typed validation and deterministic code own the saved facts and the math. Runs on local or hosted models, with an evaluation harness for comparing them.',
    stack: ['LangGraph', 'Claude API', 'Ollama', 'Structured outputs', 'Evals', 'TypeScript', 'React'],
  },

  // Platform engineering
  {
    group: 'platform',
    title: 'Micro-frontend platforms',
    body: 'Composable frontend architectures that let many teams build, test and deploy independently while the product still feels like one coherent experience.',
    stack: ['Module federation', 'React', 'TypeScript'],
  },
  {
    group: 'platform',
    title: 'Self-service onboarding',
    body: 'Guided workflows that turn complex enterprise setup, migration and configuration into something customers can finish on their own in minutes.',
    stack: ['Workflow design', 'Infrastructure as code', 'UX'],
  },
  {
    group: 'platform',
    title: 'Release confidence',
    body: 'Testing strategy, feature flag frameworks and progressive rollouts that let teams ship often without surprising the people who depend on them.',
    stack: ['Vitest', 'Playwright', 'Feature flags'],
  },
  {
    group: 'platform',
    title: 'Frontend observability',
    body: 'Real-user monitoring, error tracking and dashboards that make production behaviour visible and turn incidents into quick, evidence-based fixes.',
    stack: ['RUM', 'Sentry', 'Datadog'],
  },
  {
    group: 'platform',
    title: 'Performance at scale',
    body: 'Bundle strategy, lazy loading and rendering work that keeps data-heavy applications fast as features and users grow.',
    stack: ['Vite', 'Webpack', 'Code splitting'],
  },
  {
    group: 'platform',
    title: 'Developer experience',
    body: 'Modern build tooling, shared component libraries, Storybook and API mocking that remove friction and let engineers move without waiting on each other.',
    stack: ['Storybook', 'Design systems', 'API mocking'],
  },
];

export const principles = [
  {
    title: 'Platforms over one-offs',
    body: 'I invest in the foundations, from micro-frontend architecture to feature flags and shared tooling, that let many teams move faster. AI is the next layer of that platform.',
  },
  {
    title: 'Confidence is a feature',
    body: 'Tests, observability and controlled rollouts are how an enterprise product ships often without surprising its customers. They matter even more when part of the system is non-deterministic.',
  },
  {
    title: 'Measure the outcome',
    body: 'Setup time, load time, coverage and build speed. I tie engineering work to numbers people can see.',
  },
  {
    title: 'Lead through others',
    body: 'Design reviews, mentoring and guild work matter most when other engineers ship things they could not have shipped before.',
  },
];

export const expertise = [
  {
    area: 'AI-native engineering',
    items: ['LLM application architecture', 'LangGraph workflows', 'Structured outputs', 'Evaluation harnesses', 'Guardrails & validation', 'Prompt & context design', 'Local & hosted models', 'Retrieval-augmented generation (RAG)', 'AI-assisted development'],
  },
  {
    area: 'Technical leadership',
    items: ['Software architecture', 'Design & code reviews', 'Mentorship', 'UI guild', 'Cross-functional delivery'],
  },
  {
    area: 'Platform & architecture',
    items: ['Micro frontends', 'Feature flag frameworks', 'Design systems', 'Performance', 'Observability'],
  },
  {
    area: 'Languages & frameworks',
    items: ['TypeScript', 'JavaScript (ES6+)', 'React', 'Next.js', 'Redux', 'Node.js', 'GraphQL', 'REST'],
  },
  {
    area: 'Tooling & quality',
    items: ['Vite', 'Webpack', 'Vitest', 'Jest', 'React Testing Library', 'Playwright', 'Storybook', 'CI/CD', 'Datadog', 'Sentry'],
  },
];

export const education = [
  { degree: 'M.S. Software Engineering', school: 'San José State University', year: '2014' },
  { degree: 'B.Tech. Information Technology', school: 'JNTU Hyderabad', year: '2012' },
];

export const recognition = [
  { title: '1st place, PayPal Hackathon', detail: 'Built a utility app for the Cloudinary APIs', year: '2017' },
];
