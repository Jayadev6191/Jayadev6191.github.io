// All site copy lives here, sourced from Jay's resume (Dec 2026).

export const profile = {
  name: 'Jayadev Akkiraju',
  initials: 'JA',
  title: 'Principal Staff Software Engineer',
  company: 'Palo Alto Networks',
  location: 'San Francisco Bay Area',
  headline: 'I architect frontend platforms that enterprise products and engineering teams build on.',
  summary:
    'Principal Staff Software Engineer at Palo Alto Networks with 11+ years building large-scale web applications. I lead frontend architecture for Endpoint Management in Strata Cloud Manager, set technical direction across product, backend, UX and QA, and invest in the platforms, tooling and people that let teams ship with confidence.',
  email: 'jaidev.akkiraju@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/jayadev-akkiraju-b947576a/',
    github: 'https://github.com/Jayadev6191',
    youtube: 'https://www.youtube.com/channel/UCrHTBHBS9vZIFHxThU_S2kw',
  },
};

export const impact = [
  { value: '~1 hr', label: 'cloud data ingestion setup at Splunk, down from 4–7 days' },
  { value: '87%', label: 'faster application load after performance overhaul' },
  { value: '~98%', label: 'statement and line test coverage on EPM UI' },
  { value: '30%+', label: 'faster builds and reloads from tooling modernization' },
];

export const experience = [
  {
    role: 'Principal Staff Software Engineer',
    company: 'Palo Alto Networks',
    period: 'Sep 2024 – Present',
    summary:
      'Lead frontend architecture and end-to-end delivery for Endpoint Management (EPM) in Strata Cloud Manager.',
    highlights: [
      'Drove the evolution of EPM from a Prisma Access Agent control plane into a comprehensive endpoint management platform, leading frontend design for PABx, Endpoint AI Apps and Endpoint Insights.',
      'Designed self-service onboarding and migration workflows for Prisma Access Agent, enabling greenfield and brownfield adoption with fewer operational dependencies.',
      'Architected and modernized the micro-frontend infrastructure for scalability, maintainability and architectural consistency.',
      'Built a feature flag provider framework for controlled rollouts, per-environment configuration and independent QA validation.',
      'Established frontend observability with Datadog RUM and a later migration to Sentry.',
      'Mentor engineers, run architecture and code reviews, and drive UI guild initiatives.',
    ],
  },
  {
    role: 'Senior Software Engineer',
    company: 'Splunk',
    period: 'Nov 2019 – Sep 2024',
    summary:
      'Built Splunk Data Manager, automating cloud data ingestion into the Splunk platform for AWS and Azure administrators.',
    highlights: [
      'Cut ingestion setup from 4–7 days to about an hour by architecting a centralized application on AWS CloudFormation.',
      'Improved application performance by 87% through bundle optimization and lazy loading.',
      'Raised frontend productivity by 60% with a Mirage.js API shim that removed dependencies on backend readiness.',
      'Led features end to end: requirements, UX jam sessions, implementation, testing and monitoring dashboards.',
    ],
    link: {
      label: 'Meet the Data Manager for Splunk Cloud',
      href: 'https://www.splunk.com/en_us/blog/platform/meet-the-data-manager-for-splunk-cloud.html',
    },
  },
  {
    role: 'Senior Software Engineer',
    company: 'BYTON',
    period: 'Apr 2019 – Nov 2019',
    summary:
      'Built a diagnostics web app for vehicle technicians with React and Node.js, including admin and content-management workflows.',
    highlights: [],
  },
  {
    role: 'Software Engineer',
    company: 'Yahoo',
    period: 'Mar 2017 – Apr 2019',
    summary:
      'Led frontend development of the GDPR compliance portal that lets users worldwide manage data-privacy requests.',
    highlights: [],
  },
  {
    role: 'Software Engineer',
    company: 'Brocade',
    period: 'Aug 2015 – Mar 2017',
    summary:
      'Modernized a legacy YUI client to React and co-created a shared component library with D3.js visualizations used across teams.',
    highlights: [],
  },
];

// Portfolio-style focus areas: the kinds of systems Jay builds, written without
// employer or product specifics so they read as a body of work, not a resume.
export const work = [
  {
    title: 'Micro-frontend platforms',
    body: 'Composable frontend architectures that let many teams build, test and deploy independently while the product still feels like one coherent experience.',
    stack: ['Module federation', 'React', 'TypeScript'],
  },
  {
    title: 'Self-service onboarding',
    body: 'Guided workflows that turn complex enterprise setup, migration and configuration into something customers can finish on their own in minutes.',
    stack: ['Workflow design', 'Infrastructure as code', 'UX'],
  },
  {
    title: 'Release confidence',
    body: 'Testing strategy, feature flag frameworks and progressive rollouts that let teams ship often without surprising the people who depend on them.',
    stack: ['Vitest', 'Playwright', 'Feature flags'],
  },
  {
    title: 'Frontend observability',
    body: 'Real-user monitoring, error tracking and dashboards that make production behaviour visible and turn incidents into quick, evidence-based fixes.',
    stack: ['RUM', 'Sentry', 'Datadog'],
  },
  {
    title: 'Performance at scale',
    body: 'Bundle strategy, lazy loading and rendering work that keeps data-heavy applications fast as features and users grow.',
    stack: ['Vite', 'Webpack', 'Code splitting'],
  },
  {
    title: 'Developer experience',
    body: 'Modern build tooling, shared component libraries, Storybook and API mocking that remove friction and let engineers move without waiting on each other.',
    stack: ['Storybook', 'Design systems', 'API mocking'],
  },
];

export const principles = [
  {
    title: 'Platforms over one-offs',
    body: 'I invest in the foundations, from micro-frontend architecture to feature flags and component libraries, that let many teams move faster.',
  },
  {
    title: 'Confidence is a feature',
    body: 'Tests, observability and controlled rollouts are how an enterprise product ships often without surprising its customers.',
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
    area: 'Technical leadership',
    items: ['Frontend architecture', 'Design & code reviews', 'Mentorship', 'UI guild', 'Cross-functional delivery'],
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
