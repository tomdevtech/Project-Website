import { useLanguage } from '../context/LanguageContext'
import { GitHubIcon } from './icons'

const TEXT = {
  de: {
    role: 'AI & Software Engineer in Leipzig',
    title: ['Dinge bauen,', 'die zählen.'],
    intro:
      'Ich baue KI-Systeme, die wirklich funktionieren, von LLM-Pipelines bis zu Agentic-Architekturen. Mit einem Fundament in ERP-Entwicklung auf Microsoft Dynamics 365 Business Central bringe ich KI in echte, produktionsreife Systeme. Hier finden Sie eine Auswahl meiner Projekte, von produktiven KI-Integrationen bis zu experimentellen Multi-Agent-Systemen.',
    quote: 'Die einzige Grenze ist die, die man sich selbst setzt.',
    cta: 'Projekte ansehen',
  },
  en: {
    role: 'AI & Software Engineer based in Leipzig, Germany',
    title: ['Building things', 'that matter.'],
    intro:
      "I build AI systems that actually ship, from LLM pipelines to agentic architectures. With a foundation in ERP development on Microsoft Dynamics 365 Business Central, I bring AI into real, production-grade systems. Here you'll find a selection of my projects, from productive AI integrations to experimental multi-agent systems.",
    quote: 'The only limit is the one you set yourself.',
    cta: 'View projects',
  },
}

export function Hero() {
  const { language } = useLanguage()
  const t = TEXT[language]

  return (
    <section className="border-b border-line pt-32 pb-16 md:pt-44 md:pb-24">
      <div className="page-container">
        <p className="mb-5 text-fg-muted">
          <span className="text-fg font-medium">Tom Helling</span>
          <span aria-hidden="true" className="mx-2 text-fg-subtle">·</span>
          {t.role}
        </p>

        <h1 className="max-w-3xl text-[2.5rem] leading-[1.1] font-semibold text-fg sm:text-6xl sm:leading-[1.05]">
          {t.title[0]}
          <br />
          {t.title[1]}
        </h1>

        <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-fg-muted">{t.intro}</p>

        <blockquote className="mt-6 max-w-[62ch] border-l-2 border-line-strong pl-4 italic text-fg-subtle">
          „{t.quote}“
        </blockquote>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a href="#projects" className="btn-primary">
            {t.cta}
          </a>
          <a href="https://github.com/tomdevtech" target="_blank" rel="noreferrer" className="btn-secondary">
            <GitHubIcon size={16} />
            GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
