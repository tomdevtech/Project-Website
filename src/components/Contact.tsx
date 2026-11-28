import { useLanguage } from '../context/LanguageContext'
import { CONTACT_EMAIL, LINKEDIN_URL } from '../data/contact'
import { ArrowIcon, GitHubIcon } from './icons'

const TEXT = {
  de: {
    title: 'Kontakt',
    text: 'Sie haben eine Frage zu einem Projekt, ein Stellenangebot oder eine Idee für eine Zusammenarbeit? Am schnellsten erreichen Sie mich per E-Mail.',
    write: 'E-Mail schreiben',
    elsewhere: 'Weitere Profile',
  },
  en: {
    title: 'Contact',
    text: 'Questions about a project, a job opening or an idea for working together? Email is the fastest way to reach me.',
    write: 'Send an email',
    elsewhere: 'Other profiles',
  },
}

export function Contact() {
  const { language } = useLanguage()
  const t = TEXT[language]

  return (
    <section id="contact" className="section">
      <div className="page-container grid gap-10 md:grid-cols-[1.2fr_1fr] md:gap-16">
        <div>
          <h2 className="section-title mb-6">{t.title}</h2>
          <p className="mb-8 max-w-[56ch] leading-relaxed text-fg-muted">{t.text}</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="btn-primary">
            {t.write}
          </a>
          <p className="mt-4 font-mono text-[0.875rem] text-fg-subtle break-all">{CONTACT_EMAIL}</p>
        </div>

        <div className="self-start">
          <h3 className="mb-3 text-[0.875rem] font-medium text-fg-subtle">{t.elsewhere}</h3>
          <ul className="divide-y divide-line border-y border-line">
            <li>
              <a
                href="https://github.com/tomdevtech"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between py-3.5 text-fg transition-colors hover:text-accent"
              >
                <span className="inline-flex items-center gap-2.5">
                  <GitHubIcon size={16} />
                  GitHub
                </span>
                <ArrowIcon dir="up-right" size={14} />
              </a>
            </li>
            {LINKEDIN_URL && (
              <li>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between py-3.5 text-fg transition-colors hover:text-accent"
                >
                  LinkedIn
                  <ArrowIcon dir="up-right" size={14} />
                </a>
              </li>
            )}
            <li>
              <a
                href="https://linktr.ee/tom.devtech"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between py-3.5 text-fg transition-colors hover:text-accent"
              >
                Linktree
                <ArrowIcon dir="up-right" size={14} />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
