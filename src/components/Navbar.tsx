import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { translations } from '../translations/translations'
import { GitHubIcon } from './icons'

export function Navbar() {
  const { language, setLanguage } = useLanguage()
  const t = translations[language].navigation
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  // Section links point to the homepage so they also work from the legal pages.
  const sections = [
    { id: 'about', label: t.about },
    { id: 'experience', label: t.experience },
    { id: 'projects', label: t.projects },
    { id: 'contact', label: t.contact },
  ]
  const sectionHref = (id: string) => (isHome ? `#${id}` : `/#${id}`)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${
        scrolled || menuOpen ? 'border-line bg-bg' : 'border-transparent bg-bg'
      }`}
    >
      <nav className="page-container flex h-16 items-center justify-between" aria-label={language === 'de' ? 'Hauptnavigation' : 'Main navigation'}>
        <Link to="/" className="font-semibold text-fg tracking-tight" onClick={() => setMenuOpen(false)}>
          Tom DevTech
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {sections.map((s) => (
            <a
              key={s.id}
              href={sectionHref(s.id)}
              className="rounded-sm px-3 py-2 text-[0.9375rem] text-fg-muted transition-colors hover:text-fg"
            >
              {s.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={setLanguage}
            aria-label={t.switchLanguage}
            className="rounded-sm border border-line-strong px-2.5 py-1.5 font-mono text-[0.8125rem] text-fg-muted transition-colors hover:text-fg"
          >
            <span className={language === 'de' ? 'text-fg' : ''}>DE</span>
            <span aria-hidden="true" className="mx-1 text-fg-subtle">/</span>
            <span className={language === 'en' ? 'text-fg' : ''}>EN</span>
          </button>

          <a
            href="https://github.com/tomdevtech"
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-2 rounded-sm px-3 py-2 text-[0.9375rem] text-fg-muted transition-colors hover:text-fg"
          >
            <GitHubIcon size={16} />
            GitHub
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={t.menu}
            className="md:hidden flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-sm hover:bg-surface"
          >
            <span className={`block h-px w-5 bg-fg transition-transform duration-200 ${menuOpen ? 'translate-y-[3.5px] rotate-45' : ''}`} />
            <span className={`block h-px w-5 bg-fg transition-transform duration-200 ${menuOpen ? 'translate-y-[-3.5px] -rotate-45' : ''}`} />
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div id="mobile-menu" className="md:hidden border-t border-line bg-bg">
          <ul className="page-container py-3">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={sectionHref(s.id)}
                  onClick={() => setMenuOpen(false)}
                  className="block py-3 text-fg-muted hover:text-fg"
                >
                  {s.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="https://github.com/tomdevtech"
                target="_blank"
                rel="noreferrer"
                onClick={() => setMenuOpen(false)}
                className="block py-3 text-fg-muted hover:text-fg"
              >
                GitHub
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
