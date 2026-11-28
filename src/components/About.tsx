import { useLanguage } from '../context/LanguageContext'

const SKILLS = ['React', 'TypeScript', 'Python', 'TailwindCSS', 'Vite', 'Node.js', 'GitHub Actions', 'REST APIs', 'Docker', 'AL / BC']

const TEXT = {
  de: {
    title: 'Über mich',
    paragraphs: [
      'Ich bin Tom, AI & Software Engineer, der Ideen in produktionsreife KI-Systeme verwandelt.',
      'Seit 9 Jahren programmiere ich, die letzten 5 davon professionell als Business-Central-Entwickler. In den letzten 2 Jahren hat sich mein Fokus zunehmend Richtung LLMs, Agentic AI und moderne KI-Architekturen verschoben. Jedes Projekt ist für mich eine Chance, weiterzuwachsen.',
    ],
    comment: 'Ideen in funktionierende KI verwandeln',
    footer: 'Immer an neuen Ideen arbeitend ✓',
  },
  en: {
    title: 'About',
    paragraphs: [
      "I'm Tom, an AI & Software Engineer who turns ideas into production-ready AI systems.",
      "Programming's been part of my life for 9 years, the last 5 of them professionally as a Business Central developer. Over the past 2 years, my focus has increasingly shifted toward LLMs, Agentic AI, and modern AI architectures. Every project is a chance to grow.",
    ],
    comment: 'turn ideas into working AI',
    footer: 'Always working on new ideas ✓',
  },
}

// Small helpers for the syntax colours of the code window
const K = ({ children }: { children: string }) => <span className="tok-kw">{children}</span>
const S = ({ children }: { children: string }) => <span className="tok-str">{children}</span>
const P = ({ children }: { children: string }) => <span className="tok-prop">{children}</span>
const F = ({ children }: { children: string }) => <span className="tok-fn">{children}</span>
const N = ({ children }: { children: string }) => <span className="tok-num">{children}</span>
const C = ({ children }: { children: string }) => <span className="tok-com">{children}</span>

function CodeWindow({ comment, footer }: { comment: string; footer: string }) {
  const stack = ['Python', 'LangChain', 'OpenAI', 'TS', 'React', 'AL']
  return (
    <figure className="min-w-0 overflow-hidden rounded-md border border-line bg-surface">
      <figcaption className="border-b border-line px-5 py-2.5 font-mono text-[0.8125rem] text-fg-subtle">tom.ts</figcaption>
      <pre className="overflow-x-auto p-5 font-mono text-[0.75rem] leading-[1.9] text-fg sm:text-[0.8125rem]">
        <code>
          <K>const</K> <P>tom</P> = {'{'}
          {'\n  '}<P>name</P>: <S>"Tom DevTech"</S>,
          {'\n  '}<P>location</P>: <S>"Leipzig, DE"</S>,
          {'\n  '}<P>role</P>: <S>"AI Engineer & Software Engineer"</S>,
          {'\n  '}<P>stack</P>: [
          {stack.map((s, i) => (
            <span key={s}>
              <S>{`"${s}"`}</S>
              {i < stack.length - 1 ? ', ' : ''}
            </span>
          ))}
          ],
          {'\n  '}<P>focus</P>: <S>"AI Engineering & Architectures"</S>,
          {'\n  '}<P>coffee</P>: <N>Infinity</N>,
          {'\n  '}<F>build</F>: <K>async</K> () =&gt; {'{'}
          {'\n    '}<C>{`// ${comment}`}</C>
          {'\n    '}<K>await</K> <F>ship</F>(greatStuff);
          {'\n  }'}
          {'\n};\n\n'}
          <C>{`// ${footer}`}</C>
        </code>
      </pre>
    </figure>
  )
}

export function About() {
  const { language } = useLanguage()
  const t = TEXT[language]

  return (
    <section id="about" className="section">
      <div className="page-container grid gap-10 md:grid-cols-2 md:gap-14 md:items-start">
        <div className="min-w-0">
          <h2 className="section-title mb-6">{t.title}</h2>
          {t.paragraphs.map((p) => (
            <p key={p} className="mb-4 max-w-[62ch] leading-relaxed text-fg-muted">
              {p}
            </p>
          ))}
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Skills">
            {SKILLS.map((s) => (
              <li key={s} className="chip">
                {s}
              </li>
            ))}
          </ul>
        </div>

        <CodeWindow comment={t.comment} footer={t.footer} />
      </div>
    </section>
  )
}
