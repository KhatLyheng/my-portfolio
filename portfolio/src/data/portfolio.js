export const profile = {
  name: 'Lyheng KHAT',
  initials: 'LK',
  role: 'Full-Stack Web Developer',
  location: 'San Francisco, CA',
  availability: 'Open to new opportunities',
  headline: 'Building fast, accessible web experiences with care.',
  bio: 'I design and build clean, resilient web applications—focusing on modern frontend architecture, thoughtful UX, and maintainable backend APIs.',
  email: 'alucard.77.mm@gmail.com',
  socials: [
    { label: 'GitHub', href: 'https://github.com' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'X / Twitter', href: 'https://x.com' },
  ],
}

export const projects = [
  {
    id: 'taskflow',
    title: 'TaskFlow',
    year: '2026',
    summary:
      'A keyboard-first project tracker with offline sync, custom views, and instant search across thousands of tasks.',
    tags: ['Vue 3', 'TypeScript', 'IndexedDB'],
    liveUrl: '#',
    repoUrl: '#',
  },
  {
    id: 'pulse-metrics',
    title: 'Pulse Metrics',
    year: '2025',
    summary:
      'Lightweight Web Vitals and uptime dashboard that ingests real-user telemetry and alerts teams on regressions.',
    tags: ['Node.js', 'PostgreSQL', 'Charting'],
    liveUrl: '#',
    repoUrl: '#',
  },
  {
    id: 'markdown-studio',
    title: 'Markdown Studio',
    year: '2025',
    summary:
      'Distraction-free writing environment with live preview, export to PDF/HTML, and local-first file storage.',
    tags: ['Vite', 'Web Workers', 'CSS Grid'],
    liveUrl: '#',
    repoUrl: '#',
  },
]

export const skillGroups = [
  {
    category: 'Frontend',
    items: ['Vue 3', 'TypeScript', 'HTML & Modern CSS', 'Accessibility (WCAG)'],
  },
  {
    category: 'Backend & Data',
    items: ['Node.js', 'Python', 'PostgreSQL', 'REST & GraphQL APIs'],
  },
  {
    category: 'Tooling & Practices',
    items: ['Vite', 'Git & CI/CD', 'Automated Testing', 'Web Performance'],
  },
]
