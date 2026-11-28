import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { CONTACT_EMAIL, OPERATOR } from '../data/contact'
import { LegalPage } from './LegalPage'

const UPDATED = { de: 'Stand: 28. November 2026', en: 'Last updated: 28 November 2026' }

const ext = (href: string, label?: string) => (
  <a href={href} target="_blank" rel="noreferrer">
    {label ?? href.replace(/^https:\/\//, '')}
  </a>
)

const Email = () => <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>

const LINKS = {
  githubPrivacy: 'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement',
  githubPages: 'https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages',
  namecheapPrivacy: 'https://www.namecheap.com/legal/general/privacy-policy/',
  googlePrivacy: 'https://policies.google.com/privacy',
  dpf: 'https://www.dataprivacyframework.gov/list',
  authority: 'https://datenschutz.sachsen-anhalt.de',
}

function PrivacyDe() {
  return (
    <>
      <h2>Auf einen Blick</h2>
      <ul>
        <li>Diese Website setzt keine Cookies und verwendet keine Analyse- oder Tracking-Werkzeuge.</li>
        <li>Es werden keine Schriftarten, Skripte oder sonstigen Inhalte von fremden Servern geladen.</li>
        <li>Es gibt keine Formulare und keine Benutzerkonten.</li>
        <li>
          Personenbezogene Daten werden nur beim Hosting (technisch notwendige Zugriffsdaten) und dann verarbeitet,
          wenn Sie mir eine E-Mail schreiben.
        </li>
      </ul>

      <h2>1. Verantwortlicher</h2>
      <address>
        {OPERATOR.name}
        <br />
        {OPERATOR.street}
        <br />
        {OPERATOR.city}
        <br />
        {OPERATOR.countryDe}
        <br />
        E-Mail: <Email />
      </address>
      <p>Einen Datenschutzbeauftragten habe ich nicht benannt, da hierzu keine Pflicht besteht.</p>

      <h2>2. Hosting über GitHub Pages</h2>
      <p>
        Diese Website wird über GitHub Pages bereitgestellt. Anbieter ist die GitHub, Inc., 88 Colin P. Kelly Jr.
        Street, San Francisco, CA 94107, USA.
      </p>
      <p>
        Beim Aufruf der Website überträgt Ihr Browser automatisch technische Daten an die Server von GitHub. Dazu
        gehören insbesondere:
      </p>
      <ul>
        <li>IP-Adresse</li>
        <li>Datum und Uhrzeit des Zugriffs</li>
        <li>aufgerufene Adresse (URL) und übertragene Datenmenge</li>
        <li>Adresse der zuvor besuchten Seite (Referrer), sofern Ihr Browser sie sendet</li>
        <li>Browser und Betriebssystem (User-Agent)</li>
      </ul>
      <p>
        Diese Daten sind nötig, um die Website auszuliefern und den Betrieb gegen Angriffe abzusichern. Nach eigenen
        Angaben speichert GitHub die IP-Adressen von Besuchern zu Sicherheitszwecken ({ext(LINKS.githubPages, 'GitHub-Dokumentation')}).
        Ich selbst habe keinen Zugriff auf diese Protokolle und führe sie nicht mit anderen Daten zusammen.
      </p>
      <p>
        <strong>Rechtsgrundlage</strong> ist Art. 6 Abs. 1 lit. f DSGVO. Mein berechtigtes Interesse liegt in einer
        sicheren und zuverlässigen Bereitstellung der Website.
      </p>
      <p>
        <strong>Übermittlung in die USA:</strong> GitHub verarbeitet Daten auch in den USA. GitHub, Inc. ist nach dem
        EU-US Data Privacy Framework zertifiziert ({ext(LINKS.dpf, 'Liste der zertifizierten Unternehmen')}). Für
        zertifizierte Unternehmen besteht ein Angemessenheitsbeschluss der EU-Kommission vom 10. Juli 2023 (Art. 45
        DSGVO).
      </p>
      <p>
        <strong>Speicherdauer:</strong> Wie lange GitHub die Zugriffsdaten speichert, legt GitHub fest. Weitere
        Informationen: {ext(LINKS.githubPrivacy, 'Datenschutzerklärung von GitHub')}.
      </p>

      <h2>3. Domain und DNS über Namecheap</h2>
      <p>
        Die Domain tom-devtech.com ist bei Namecheap, Inc., Phoenix, Arizona, USA registriert. Namecheap betreibt
        auch die Nameserver, die die Domain in die Serveradresse von GitHub übersetzen. Bei dieser Namensauflösung
        erhält Namecheap in der Regel nur die IP-Adresse des DNS-Servers, den Ihr Gerät verwendet (meist der Ihres
        Internetanbieters), nicht Ihre eigene.
      </p>
      <p>
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; mein berechtigtes Interesse ist die Erreichbarkeit der
        Website unter einer eigenen Domain. Weitere Informationen:{' '}
        {ext(LINKS.namecheapPrivacy, 'Datenschutzerklärung von Namecheap')}.
      </p>

      <h2>4. Speicherung der Spracheinstellung</h2>
      <p>
        Wenn Sie die Sprache umschalten, speichert die Website Ihre Wahl („de“ oder „en“) im lokalen Speicher Ihres
        Browsers (Local Storage) unter dem Schlüssel „language“. Der Wert verlässt Ihr Gerät nicht und wird nicht an
        mich oder Dritte übertragen. Sie können ihn jederzeit über die Einstellungen Ihres Browsers löschen.
      </p>
      <p>
        Die Speicherung ist für die von Ihnen gewünschte Funktion unbedingt erforderlich und daher nach § 25 Abs. 2
        Nr. 2 TDDDG ohne Einwilligung zulässig.
      </p>

      <h2>5. Kontakt per E-Mail</h2>
      <p>
        Wenn Sie mir eine E-Mail schreiben, verarbeite ich Ihre E-Mail-Adresse, Ihren Namen, sofern Sie ihn angeben,
        und den Inhalt Ihrer Nachricht, um Ihre Anfrage zu beantworten.
      </p>
      <p>
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der Beantwortung von Anfragen).
        Geht es um ein mögliches Arbeits- oder Vertragsverhältnis, ist Rechtsgrundlage Art. 6 Abs. 1 lit. b DSGVO.
        Ich lösche die Nachrichten, wenn die Anfrage abschließend erledigt ist und keine gesetzlichen
        Aufbewahrungspflichten bestehen.
      </p>
      <p>
        Mein Postfach wird von Google bereitgestellt (für Nutzer in Europa: Google Ireland Limited, Gordon House,
        Barrow Street, Dublin 4, Irland). E-Mails werden daher auf Servern von Google gespeichert, auch in den USA.
        Google LLC ist nach dem EU-US Data Privacy Framework zertifiziert. Weitere Informationen:{' '}
        {ext(LINKS.googlePrivacy, 'Datenschutzerklärung von Google')}.
      </p>

      <h2>6. Links zu anderen Websites</h2>
      <p>
        Diese Website verlinkt auf GitHub, LinkedIn und Linktree. Daten werden an diese Anbieter erst übertragen, wenn Sie
        einen Link anklicken. Ab dann gilt die Datenschutzerklärung des jeweiligen Anbieters.
      </p>

      <h2>7. Ihre Rechte</h2>
      <p>Sie haben gegenüber mir folgende Rechte hinsichtlich Ihrer personenbezogenen Daten:</p>
      <ul>
        <li>Auskunft (Art. 15 DSGVO)</li>
        <li>Berichtigung (Art. 16 DSGVO)</li>
        <li>Löschung (Art. 17 DSGVO)</li>
        <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
        <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
      </ul>
      <p>
        Für Anfragen genügt eine formlose E-Mail an <Email />.
      </p>

      <h3>Widerspruchsrecht (Art. 21 DSGVO)</h3>
      <p>
        <strong>
          Soweit ich Daten auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO verarbeite, können Sie aus Gründen, die sich
          aus Ihrer besonderen Situation ergeben, jederzeit Widerspruch gegen diese Verarbeitung einlegen.
        </strong>{' '}
        Ich verarbeite die Daten dann nicht mehr, es sei denn, ich kann zwingende schutzwürdige Gründe nachweisen, die
        Ihre Interessen überwiegen, oder die Verarbeitung dient der Geltendmachung, Ausübung oder Verteidigung von
        Rechtsansprüchen.
      </p>

      <h3>Beschwerderecht (Art. 77 DSGVO)</h3>
      <p>
        Sie können sich bei einer Datenschutz-Aufsichtsbehörde beschweren, insbesondere in dem Mitgliedstaat Ihres
        Aufenthaltsorts, Ihres Arbeitsplatzes oder des mutmaßlichen Verstoßes. Für mich zuständig ist:
      </p>
      <address>
        Landesbeauftragte für den Datenschutz Sachsen-Anhalt
        <br />
        Otto-von-Guericke-Straße 34a
        <br />
        39104 Magdeburg
        <br />
        {ext(LINKS.authority)}
      </address>

      <h2>8. Keine automatisierte Entscheidungsfindung</h2>
      <p>
        Es findet keine automatisierte Entscheidungsfindung einschließlich Profiling im Sinne von Art. 22 DSGVO
        statt. Sie sind weder gesetzlich noch vertraglich verpflichtet, mir personenbezogene Daten bereitzustellen.
      </p>

      <p>
        Angaben zum Anbieter finden Sie im <Link to="/imprint">Impressum</Link>.
      </p>
    </>
  )
}

function PrivacyEn() {
  return (
    <>
      <p>
        <em>This is a translation for convenience. The German version is legally binding.</em>
      </p>

      <h2>Summary</h2>
      <ul>
        <li>This website sets no cookies and uses no analytics or tracking tools.</li>
        <li>No fonts, scripts or other content are loaded from third-party servers.</li>
        <li>There are no forms and no user accounts.</li>
        <li>
          Personal data is only processed for hosting (technically necessary access data) and when you send me an
          email.
        </li>
      </ul>

      <h2>1. Controller</h2>
      <address>
        {OPERATOR.name}
        <br />
        {OPERATOR.street}
        <br />
        {OPERATOR.city}
        <br />
        {OPERATOR.countryEn}
        <br />
        Email: <Email />
      </address>
      <p>I have not appointed a data protection officer, as there is no obligation to do so.</p>

      <h2>2. Hosting on GitHub Pages</h2>
      <p>
        This website is served by GitHub Pages, provided by GitHub, Inc., 88 Colin P. Kelly Jr. Street, San
        Francisco, CA 94107, USA.
      </p>
      <p>When you open the website, your browser automatically sends technical data to GitHub's servers, in particular:</p>
      <ul>
        <li>IP address</li>
        <li>date and time of access</li>
        <li>requested address (URL) and amount of data transferred</li>
        <li>address of the previously visited page (referrer), if your browser sends it</li>
        <li>browser and operating system (user agent)</li>
      </ul>
      <p>
        This data is needed to deliver the website and protect it against attacks. According to GitHub, visitor IP
        addresses are stored for security purposes ({ext(LINKS.githubPages, 'GitHub documentation')}). I have no
        access to these logs and do not combine them with other data.
      </p>
      <p>
        <strong>Legal basis</strong> is Art. 6(1)(f) GDPR. My legitimate interest is providing the website securely
        and reliably.
      </p>
      <p>
        <strong>Transfer to the USA:</strong> GitHub also processes data in the USA. GitHub, Inc. is certified under
        the EU-U.S. Data Privacy Framework ({ext(LINKS.dpf, 'list of certified organisations')}), which is covered by
        the European Commission's adequacy decision of 10 July 2023 (Art. 45 GDPR).
      </p>
      <p>
        <strong>Retention:</strong> GitHub decides how long access data is kept. More information:{' '}
        {ext(LINKS.githubPrivacy, "GitHub's privacy statement")}.
      </p>

      <h2>3. Domain and DNS via Namecheap</h2>
      <p>
        The domain tom-devtech.com is registered with Namecheap, Inc., Phoenix, Arizona, USA, which also runs the
        name servers that translate the domain into GitHub's server address. During this lookup Namecheap usually
        only receives the IP address of the DNS resolver your device uses (typically your internet provider's), not
        your own.
      </p>
      <p>
        Legal basis is Art. 6(1)(f) GDPR; my legitimate interest is making the website available under its own
        domain. More information: {ext(LINKS.namecheapPrivacy, "Namecheap's privacy policy")}.
      </p>

      <h2>4. Language preference</h2>
      <p>
        When you switch the language, the website stores your choice ("de" or "en") in your browser's local storage
        under the key "language". The value never leaves your device and is not sent to me or anyone else. You can
        delete it at any time in your browser settings.
      </p>
      <p>
        Storing it is strictly necessary for the function you requested and therefore permitted without consent
        under § 25(2) no. 2 TDDDG.
      </p>

      <h2>5. Contact by email</h2>
      <p>
        If you email me, I process your email address, your name if you provide it, and the content of your message
        in order to reply.
      </p>
      <p>
        Legal basis is Art. 6(1)(f) GDPR (legitimate interest in answering enquiries). If the enquiry concerns a
        possible employment or contractual relationship, the legal basis is Art. 6(1)(b) GDPR. I delete messages once
        the enquiry has been dealt with and no statutory retention obligations apply.
      </p>
      <p>
        My mailbox is provided by Google (for users in Europe: Google Ireland Limited, Gordon House, Barrow Street,
        Dublin 4, Ireland), so emails are stored on Google servers, including in the USA. Google LLC is certified
        under the EU-U.S. Data Privacy Framework. More information: {ext(LINKS.googlePrivacy, "Google's privacy policy")}.
      </p>

      <h2>6. Links to other websites</h2>
      <p>
        This website links to GitHub, LinkedIn and Linktree. No data is sent to these providers unless you click a link. From
        then on, the provider's own privacy policy applies.
      </p>

      <h2>7. Your rights</h2>
      <p>You have the following rights regarding your personal data:</p>
      <ul>
        <li>access (Art. 15 GDPR)</li>
        <li>rectification (Art. 16 GDPR)</li>
        <li>erasure (Art. 17 GDPR)</li>
        <li>restriction of processing (Art. 18 GDPR)</li>
        <li>data portability (Art. 20 GDPR)</li>
      </ul>
      <p>
        An informal email to <Email /> is enough.
      </p>

      <h3>Right to object (Art. 21 GDPR)</h3>
      <p>
        <strong>
          Where I process data on the basis of Art. 6(1)(f) GDPR, you may object to this processing at any time on
          grounds relating to your particular situation.
        </strong>{' '}
        I will then stop processing the data unless I can demonstrate compelling legitimate grounds that override
        your interests, or the processing serves the establishment, exercise or defence of legal claims.
      </p>

      <h3>Right to lodge a complaint (Art. 77 GDPR)</h3>
      <p>
        You can lodge a complaint with a data protection supervisory authority, in particular in the member state of
        your habitual residence, place of work or the alleged infringement. The authority responsible for me is:
      </p>
      <address>
        Landesbeauftragte für den Datenschutz Sachsen-Anhalt
        <br />
        Otto-von-Guericke-Straße 34a
        <br />
        39104 Magdeburg, Germany
        <br />
        {ext(LINKS.authority)}
      </address>

      <h2>8. No automated decision-making</h2>
      <p>
        No automated decision-making, including profiling, within the meaning of Art. 22 GDPR takes place. You are
        not legally or contractually obliged to provide me with personal data.
      </p>

      <p>
        Provider details are in the <Link to="/imprint">legal notice</Link>.
      </p>
    </>
  )
}

export function DataSec() {
  const { language } = useLanguage()
  const de = language === 'de'

  return (
    <LegalPage title={de ? 'Datenschutzerklärung' : 'Privacy policy'} updated={UPDATED[language]}>
      {de ? <PrivacyDe /> : <PrivacyEn />}
    </LegalPage>
  )
}
