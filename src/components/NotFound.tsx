import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'

const TEXT = {
  de: {
    title: 'Seite nicht gefunden',
    text: (path: string) => `Die Adresse ${path} gibt es auf dieser Website nicht. Vielleicht hat sich der Link geändert.`,
    home: 'Zur Startseite',
    projects: 'Projekte ansehen',
  },
  en: {
    title: 'Page not found',
    text: (path: string) => `The address ${path} does not exist on this website. The link may have changed.`,
    home: 'Go to homepage',
    projects: 'View projects',
  },
}

export function NotFound() {
  const { language } = useLanguage()
  const { pathname } = useLocation()
  const t = TEXT[language]

  // Keep this page out of search results.
  useEffect(() => {
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex'
    document.head.appendChild(meta)
    const title = document.title
    document.title = `404 – ${t.title}`
    return () => {
      meta.remove()
      document.title = title
    }
  }, [t.title])

  return (
    <div className="page-container pt-32 pb-24 md:pt-44">
      <p className="mb-4 font-mono text-[0.875rem] text-fg-subtle">404</p>
      <h1 className="text-3xl font-semibold text-fg md:text-4xl">{t.title}</h1>
      <p className="mt-4 max-w-[60ch] leading-relaxed text-fg-muted break-words">{t.text(pathname)}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/" className="btn-primary">
          {t.home}
        </Link>
        <Link to="/#projects" className="btn-secondary">
          {t.projects}
        </Link>
      </div>
    </div>
  )
}
