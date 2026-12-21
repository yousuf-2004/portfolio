import { repos } from './profile'

// Every skill lists the repository that proves it. Sources were read from
// each repo's package.json, go.mod and source files. Skills with no code
// behind them (C#, Python, n8n) are intentionally left out.

export type Evidence = { label: string; href: string }
export type Skill = { name: string; seenIn: Evidence[] }
export type SkillGroup = { category: string; skills: Skill[] }

const eventhive = { label: 'EventHive', href: repos.eventhive }
const bookhive = { label: 'BookHive', href: repos.bookhive }
const bookhiveApi = { label: 'BookHive API', href: `${repos.bookhive}/tree/main/backend` }
const tsFundamentals = { label: 'TypeScript Fundamentals', href: repos.typescript }
const cp = { label: 'CP archive', href: repos.cp }
const site = { label: 'This site', href: repos.portfolio }

export const skillGroups: SkillGroup[] = [
  {
    category: 'Programming languages',
    skills: [
      { name: 'C++', seenIn: [cp] },
      { name: 'TypeScript', seenIn: [eventhive, tsFundamentals, site] },
      { name: 'JavaScript', seenIn: [bookhive] },
      { name: 'Go', seenIn: [bookhiveApi] },
    ],
  },
  {
    category: 'Frontend',
    skills: [
      { name: 'React and React Router', seenIn: [bookhive, site] },
      { name: 'Tailwind CSS', seenIn: [bookhive, site] },
      { name: 'Vite', seenIn: [bookhive, site] },
      { name: 'Recharts', seenIn: [bookhive] },
      { name: 'Motion', seenIn: [site] },
    ],
  },
  {
    category: 'Backend',
    skills: [
      { name: 'Node.js and Express 5', seenIn: [eventhive] },
      { name: 'Gin', seenIn: [bookhiveApi] },
      { name: 'REST API design', seenIn: [eventhive, bookhiveApi] },
      { name: 'JWT auth and bcrypt', seenIn: [eventhive, bookhiveApi] },
      { name: 'Role-based access control', seenIn: [eventhive] },
    ],
  },
  {
    category: 'Databases',
    skills: [
      { name: 'PostgreSQL with the pg driver', seenIn: [eventhive] },
      { name: 'Transactions and row locks', seenIn: [eventhive] },
      { name: 'SQLite with GORM', seenIn: [bookhiveApi] },
    ],
  },
  {
    category: 'Tools and technologies',
    skills: [
      { name: 'Git and GitHub', seenIn: [{ label: 'All repositories', href: 'https://github.com/yousuf-2004?tab=repositories' }] },
      { name: 'Vercel', seenIn: [eventhive] },
      { name: 'ESLint', seenIn: [bookhive] },
      { name: 'tsx and tsup', seenIn: [eventhive] },
      { name: 'Go testing', seenIn: [bookhiveApi] },
    ],
  },
  {
    category: 'CS fundamentals',
    skills: [
      { name: 'Data structures and algorithms', seenIn: [cp] },
      { name: 'Object-oriented programming', seenIn: [tsFundamentals] },
      { name: 'Concurrency control', seenIn: [eventhive] },
      { name: 'Relational schema design', seenIn: [eventhive] },
    ],
  },
]
