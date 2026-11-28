import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { translations } from '../translations/translations'

export function Footer() {
  const { language } = useLanguage()
  const t = translations[language].navigation

  return (
    <footer className="border-t border-line">
      <div className="page-container flex flex-col gap-4 py-8 text-[0.875rem] text-fg-subtle sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Tom Helling</p>
        <nav aria-label={language === 'de' ? 'Rechtliches' : 'Legal'}>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link to="/imprint" className="hover:text-fg transition-colors">
                {t.imprint}
              </Link>
            </li>
            <li>
              <Link to="/dataSec" className="hover:text-fg transition-colors">
                {t.privacy}
              </Link>
            </li>
            <li>
              <a href="https://github.com/tomdevtech/Project-Website" target="_blank" rel="noreferrer" className="hover:text-fg transition-colors">
                {language === 'de' ? 'Quellcode' : 'Source code'}
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  )
}
