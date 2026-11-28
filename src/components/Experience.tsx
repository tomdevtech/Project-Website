import { useLanguage } from '../context/LanguageContext'

interface Station {
  period: string
  title: string
  place?: string
  text: string
}

// Roles and degrees from the CV. Employer names are intentionally left out.
const TEXT: Record<'de' | 'en', { title: string; work: string; education: string; stations: { work: Station[]; education: Station[] } }> = {
  de: {
    title: 'Werdegang',
    work: 'Beruf',
    education: 'Studium',
    stations: {
      work: [
        {
          period: 'seit 10/2026',
          title: 'KI-Manager',
          place: 'Leipzig',
          text: 'Beratung, Planung und Umsetzung von KI-Projekten, Entwicklung von KI-Integrationen und Schulung von Mitarbeitenden im Umgang mit KI.',
        },
        {
          period: '12/2024 – 09/2026',
          title: 'Associate Engineer, Microsoft Dynamics 365 Business Central',
          place: 'Leipzig',
          text: 'Entwicklung von ERP-Modulen in AL und Anbindung von KI-Modellen (OpenAI, Azure). Umsetzung einer zweistufigen KI-Lösung, die Produktbeschreibungen erzeugt und deren Qualität per LLM-as-a-Judge bewertet.',
        },
        {
          period: '10/2021 – 11/2024',
          title: 'Dualer Student und Werkstudent Softwareentwicklung',
          text: 'Entwicklung von Modulen für Business Central, Integration externer Schnittstellen und erste KI-Prototypen, unter anderem zur automatisierten Erzeugung von Demo-Daten.',
        },
      ],
      education: [
        {
          period: '10/2024 – 09/2026',
          title: 'M.Sc. Wirtschaftsinformatik',
          place: 'Hochschule Merseburg',
          text: 'Masterarbeit: KI-gestützte Qualitätssicherung multimodaler Produktbeschreibungen am Beispiel von Business Central (LLM-as-a-Judge).',
        },
        {
          period: '2021 – 2024',
          title: 'B.Sc. Informatik',
          place: 'Berufsakademie Leipzig',
          text: 'Bachelorarbeit: Auswahl und Integration von KI in ERP-Systeme am Fallbeispiel von Business Central.',
        },
      ],
    },
  },
  en: {
    title: 'Experience',
    work: 'Work',
    education: 'Education',
    stations: {
      work: [
        {
          period: 'since 10/2026',
          title: 'AI Manager',
          place: 'Leipzig',
          text: 'Advising on, planning and delivering AI projects, building AI integrations and training staff to work with AI.',
        },
        {
          period: '12/2024 – 09/2026',
          title: 'Associate Engineer, Microsoft Dynamics 365 Business Central',
          place: 'Leipzig',
          text: 'Developed ERP modules in AL and connected AI models (OpenAI, Azure). Built a two-stage AI solution that generates product descriptions and rates their quality with an LLM-as-a-judge.',
        },
        {
          period: '10/2021 – 11/2024',
          title: 'Dual student and working student, software development',
          text: 'Developed Business Central modules, integrated external interfaces and built early AI prototypes, including automated demo data generation.',
        },
      ],
      education: [
        {
          period: '10/2024 – 09/2026',
          title: 'M.Sc. Business Informatics',
          place: 'Merseburg University of Applied Sciences',
          text: "Master's thesis: AI-based quality assurance of multimodal product descriptions, using Business Central as an example (LLM-as-a-judge).",
        },
        {
          period: '2021 – 2024',
          title: 'B.Sc. Computer Science',
          place: 'Berufsakademie Leipzig',
          text: "Bachelor's thesis: selecting and integrating AI in ERP systems, using Business Central as a case study.",
        },
      ],
    },
  },
}

function Timeline({ label, stations }: { label: string; stations: Station[] }) {
  return (
    <div>
      <h3 className="mb-4 text-[0.875rem] font-medium text-fg-subtle">{label}</h3>
      <ol className="border-l border-line">
        {stations.map((s) => (
          <li key={s.period + s.title} className="relative pb-8 pl-6 last:pb-0">
            <span aria-hidden="true" className="absolute left-[-4.5px] top-[0.45rem] size-2 rounded-full bg-line-strong" />
            <p className="font-mono text-[0.8125rem] text-fg-subtle">{s.period}</p>
            <p className="mt-1 font-medium text-fg">
              {s.title}
              {s.place && <span className="font-normal text-fg-muted"> · {s.place}</span>}
            </p>
            <p className="mt-1.5 max-w-[60ch] leading-relaxed text-fg-muted">{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}

export function Experience() {
  const { language } = useLanguage()
  const t = TEXT[language]

  return (
    <section id="experience" className="section border-t border-line">
      <div className="page-container">
        <h2 className="section-title mb-10">{t.title}</h2>
        <div className="grid gap-12 md:grid-cols-2 md:gap-14">
          <Timeline label={t.work} stations={t.stations.work} />
          <Timeline label={t.education} stations={t.stations.education} />
        </div>
      </div>
    </section>
  )
}
