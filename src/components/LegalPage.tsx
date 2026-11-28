import { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { translations } from '../translations/translations'
import { ArrowIcon } from './icons'

export function LegalPage({ title, updated, children }: { title: string; updated?: string; children: ReactNode }) {
  const { language } = useLanguage()
  const t = translations[language].navigation

  return (
    <div className="page-container pt-28 pb-20 md:pt-36">
      <Link to="/" className="mb-10 inline-flex items-center gap-1.5 text-[0.9375rem] text-fg-muted transition-colors hover:text-fg">
        <ArrowIcon dir="left" size={14} />
        {t.backHome}
      </Link>

      <h1 className="text-3xl font-semibold text-fg md:text-4xl">{title}</h1>
      {updated && <p className="mt-3 text-[0.875rem] text-fg-subtle">{updated}</p>}

      <div className="legal mt-8">{children}</div>
    </div>
  )
}
