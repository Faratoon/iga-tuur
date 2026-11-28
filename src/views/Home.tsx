import { brokers } from '../lib/brokers'
import { useApp } from '../lib/store'
import { useT } from '../lib/i18n'

export default function Home() {
  const { profile } = useApp()
  const t = useT()

  const steps = [
    {
      so: 'Geli xogtaada',
      en: 'Enter your details',
      dso: 'Magac, magacyo kale, iimayl, telefoon, dal. Waxba lama rarto.',
      den: 'Name, aliases, email, phone, country. Nothing is uploaded.',
    },
    {
      so: 'Hel liiska',
      en: 'Get your list',
      dso: 'Sida xogtaada loo iibiyo ayaa loo kala hormariyay, link tirtiris toos ahna wuu la socdaa.',
      den: 'Ranked by how likely a broker holds you, each with a direct opt-out link.',
    },
    {
      so: 'Dir codsiga',
      en: 'Send requests',
      dso: 'GDPR (EU/UK) ama CCPA (California) codsi diyaar ah — AI-na wuu kuu hagaajin karaa.',
      den: 'Ready GDPR (EU/UK) or CCPA (California) letters — AI can sharpen them.',
    },
    {
      so: 'La soco',
      en: 'Track it',
      dso: 'Xaaladda broker kasta, taariikhda, iyo digniin dib-u-eegis 6 bilood kasta.',
      den: 'Status per broker, dates, and a recheck reminder every 6 months.',
    },
  ]

  return (
    <>
      <section className="hero">
        <span className="eyebrow">
          {t('DeleteMe-ga Soomaaliyeed · 100% furan', 'The Somali DeleteMe · 100% open source')}
        </span>
        <h1>{t('Xogtaada ka tirtir internetka.', 'Take yourself off the internet.')}</h1>
        <p className="lead">
          {t(
            `${brokers.length} shirkadood oo xogta dadka iibiya ayaa liiska ku jira. Iga Tuur waxay kuu diyaarisaa codsiyada tirtirista ee sharci — GDPR iyo CCPA — AI-na waxay ka caawinaysaa inaad hesho bogagga xogtaada.`,
            `${brokers.length} data brokers in one list. Iga Tuur drafts the legal removal requests — GDPR and CCPA — and AI helps you find the pages that expose you.`,
          )}
        </p>
        <div className="cta">
          <a className="btn primary" href="#/setup">
            {profile.fullName
              ? t('Sii wad liiska', 'Continue to your list')
              : t('Bilow — waa bilaash', 'Start — it is free')}
          </a>
          <a className="btn" href="#/track">
            {t('Raadraac', 'Open tracker')}
          </a>
        </div>
        <div className="stats">
          <div>
            <b>{brokers.length}</b>
            <span>{t('data broker', 'data brokers')}</span>
          </div>
          <div>
            <b>3</b>
            <span>{t('nooc codsi sharci', 'legal letter types')}</span>
          </div>
          <div>
            <b>0</b>
            <span>{t('akoonto la rabo', 'accounts needed')}</span>
          </div>
        </div>
      </section>

      <section className="steps">
        {steps.map((s, i) => (
          <article className="card" key={i}>
            <span className="num">{i + 1}</span>
            <h3>{t(s.so, s.en)}</h3>
            <p className="muted">{t(s.dso, s.den)}</p>
          </article>
        ))}
      </section>

      <section className="callout">
        <h2>{t('Maxaad ku bilaabaysaa?', 'What do you start with?')}</h2>
        <p>
          {t(
            'Bilaash. Ma jiro akoon, ma jiro lacag, ma jiro xog aad u dirtay server. Waxa kaliya ee loo baahan yahay waa inaad iimaylkaaga ama telefoonkaaga haysato si aad u xaqiijiso codsiyada.',
            'Free. No account, no payment, no server holding your data. You only need your email or phone to verify requests.',
          )}
        </p>
        <p className="muted">
          {t(
            'Haddii aad tahay Soomaali ku nool EU/UK, GDPR waxay ku siinaysaa xaq tirtiris 30 maalmood gudahood. Haddii aad ku nooshahay Mareykanka, CCPA iyo sharciyada gobolku way shaqeeyaan.',
            'If you live in the EU/UK, GDPR gives you an erasure right with a one-month deadline. In the US, CCPA and state laws apply.',
          )}
        </p>
      </section>
    </>
  )
}
