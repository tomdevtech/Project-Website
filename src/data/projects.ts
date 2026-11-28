import data from './projects.json'
import type { Language } from '../context/LanguageContext'

/**
 * Project list for the carousel.
 *
 * projects.json is the single source of truth. It is edited by hand or by
 * scripts/update-projects.mjs (via pull request). Order in the file = order on
 * the site; only entries with "show": true are displayed.
 */

export const GITHUB_USER = 'tomdevtech'

export const TAG_LABELS = {
  ai: 'AI',
  python: 'Python',
  typescript: 'TypeScript',
  javascript: 'JavaScript',
  react: 'React',
  tailwind: 'Tailwind',
  vite: 'Vite',
  docker: 'Docker',
  al: 'AL / BC',
  java: 'Java',
  html: 'HTML',
} as const

export type TagKey = keyof typeof TAG_LABELS

interface LocalizedText {
  title: string
  description: string
}

export interface Project {
  repo: string
  href: string
  tags: TagKey[]
  text: Record<Language, LocalizedText>
}

const isText = (v: unknown): v is LocalizedText =>
  typeof v === 'object' &&
  v !== null &&
  typeof (v as LocalizedText).title === 'string' &&
  typeof (v as LocalizedText).description === 'string'

const isTag = (t: unknown): t is TagKey => typeof t === 'string' && t in TAG_LABELS

// GitHub repository name; "." and ".." are excluded so the URL cannot leave the user path.
const REPO_NAME = /^(?!\.{1,2}$)[A-Za-z0-9._-]{1,100}$/

export const PROJECTS: Project[] = data.projects
  .filter((p) => p.show === true && REPO_NAME.test(p.repo) && isText(p.de) && isText(p.en))
  .map((p) => ({
    repo: p.repo,
    href: `https://github.com/${GITHUB_USER}/${p.repo}`,
    tags: Array.isArray(p.tags) ? (p.tags as unknown[]).filter(isTag) : [],
    text: { de: p.de, en: p.en },
  }))
