import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { CONTACT_EMAIL, OPERATOR } from '../data/contact'
import { LegalPage } from './LegalPage'

const Address = ({ country }: { country: string }) => (
  <address>
    {OPERATOR.name}
    <br />
    {OPERATOR.street}
    <br />
    {OPERATOR.city}
    <br />
    {country}
  </address>
)

const Email = () => <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>

const LICENSE_URL = 'https://github.com/tomdevtech/Project-Website/blob/main/LICENSE'

function ImprintDe() {
  return (
    <>
      <h2>Angaben gemäß § 5 DDG und § 18 Abs. 1 MStV</h2>
      <Address country={OPERATOR.countryDe} />

      <h2>Kontakt</h2>
      <p>
        E-Mail: <Email />
      </p>

      <h2>Verantwortlich für den Inhalt</h2>
      <p>{OPERATOR.name}, Anschrift wie oben.</p>

      <h2>Zweck der Website</h2>
      <p>
        Diese Website stellt meine Softwareprojekte vor. Ich biete über sie keine Waren oder Dienstleistungen an.
      </p>

      <h2>Haftung für Inhalte</h2>
      <p>
        Für eigene Inhalte auf dieser Website bin ich nach den allgemeinen Gesetzen verantwortlich. Ich erstelle sie
        sorgfältig, kann für Richtigkeit, Vollständigkeit und Aktualität aber keine Gewähr übernehmen.
      </p>

      <h2>Haftung für Links</h2>
      <p>
        Diese Website enthält Links zu Websites Dritter, auf deren Inhalte ich keinen Einfluss habe. Für diese Inhalte
        ist der jeweilige Anbieter verantwortlich. Zum Zeitpunkt der Verlinkung waren keine Rechtsverstöße erkennbar.
        Werden mir Rechtsverletzungen bekannt, entferne ich den betreffenden Link umgehend.
      </p>

      <h2>Urheberrecht</h2>
      <p>
        Texte auf dieser Website unterliegen dem deutschen Urheberrecht. Der Quellcode der Website ist unter der{' '}
        <a href={LICENSE_URL} target="_blank" rel="noreferrer">
          MIT-Lizenz
        </a>{' '}
        veröffentlicht. Die verlinkten Projekte stehen unter den Lizenzen, die im jeweiligen Repository angegeben sind.
      </p>

      <p>
        Informationen zum Umgang mit Ihren Daten finden Sie in der <Link to="/dataSec">Datenschutzerklärung</Link>.
      </p>
    </>
  )
}

function ImprintEn() {
  return (
    <>
      <p>
        <em>
          This is a translation for convenience. The German version is legally binding.
        </em>
      </p>

      <h2>Information pursuant to § 5 DDG and § 18 (1) MStV</h2>
      <Address country={OPERATOR.countryEn} />

      <h2>Contact</h2>
      <p>
        Email: <Email />
      </p>

      <h2>Responsible for content</h2>
      <p>{OPERATOR.name}, address as above.</p>

      <h2>Purpose of this website</h2>
      <p>This website presents my software projects. I do not offer goods or services through it.</p>

      <h2>Liability for content</h2>
      <p>
        I am responsible for my own content on this website under general law. I prepare it carefully but cannot
        guarantee that it is correct, complete or up to date.
      </p>

      <h2>Liability for links</h2>
      <p>
        This website links to third-party websites whose content I cannot control. The respective provider is
        responsible for that content. No legal violations were apparent at the time of linking. If I become aware of
        any, I will remove the link promptly.
      </p>

      <h2>Copyright</h2>
      <p>
        Texts on this website are protected by German copyright law. The website's source code is published under the{' '}
        <a href={LICENSE_URL} target="_blank" rel="noreferrer">
          MIT License
        </a>
        . The linked projects are licensed as stated in their repositories.
      </p>

      <p>
        For information on how your data is handled, see the <Link to="/dataSec">privacy policy</Link>.
      </p>
    </>
  )
}

export function ImPrint() {
  const { language } = useLanguage()
  const de = language === 'de'

  return <LegalPage title={de ? 'Impressum' : 'Legal notice'}>{de ? <ImprintDe /> : <ImprintEn />}</LegalPage>
}
