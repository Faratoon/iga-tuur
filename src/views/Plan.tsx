import { useEffect, useMemo, useState } from 'react'
import { brokers } from '../lib/brokers'
import { CATEGORIES, CAT_LABEL, EU_UK, STATUSES } from '../data/meta'
import { renderLetter } from '../lib/letters'
import { improveLetter, scanPage, type ScanMatch } from '../lib/ai'
import { setItem, useApp } from '../lib/store'
import { useT } from '../lib/i18n'
import type { Broker, Status } from '../lib/types'

const REGION_LABEL = { us: 'US', eu: 'EU / UK', global: 'Global' }

export default function Plan() {
  const { profile, items, lang } = useApp()
  const t = useT()
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('')
  const [status, setStatus] = useState('')
  const [regions, setRegions] = useState<Set<Broker['region']>>(
    () => new Set<Broker['region']>(profile.country === 'US' ? ['us', 'global'] : EU_UK[profile.country] === true ? ['eu', 'global'] : ['us', 'eu', 'global']),
  )
  const [limit, setLimit] = useState(80)
  const [open, setOpen] = useState<Broker | null>(null)

  const list = useMemo(() => brokers.filter(b => {
    if (!regions.has(b.region)) return false
    if (cat && b.category !== cat) return false
    if (status && (items[b.id]?.status ?? 'todo') !== status) return false
    const needle = q.trim().toLowerCase()
    return !needle || b.name.toLowerCase().includes(needle)
  }), [regions, cat, status, q, items])

  if (!profile.fullName) {
    return (
      <section className="narrow">
        <h1>{t('Liiskaaga', 'Your list')}</h1>
        <p className="muted">
          {t(
            'Marka hore geli magacaaga iyo dal, si liiska brokerada loo kala hormeeyo.',
            'Add your name and country first so the broker list can be ranked for you.',
          )}
        </p>
        <a className="btn primary" href="#/setup">{t('Geli xogtaada', 'Enter your details')}</a>
      </section>
    )
  }

  const sent = brokers.filter(b => items[b.id]?.status === 'sent').length
  const removed = brokers.filter(b => items[b.id]?.status === 'removed').length

  return (
    <>
      <section className="head">
        <div>
          <h1>{t('Liiskaaga', 'Your list')}</h1>
          <p className="muted">
            {profile.fullName}
            {profile.country ? ` · ${profile.country}` : ''} ·{' '}
            <a href="#/setup">{t('beddel', 'edit')}</a>
          </p>
        </div>
        <div className="mini">
          <span><b>{sent}</b> {t('la diray', 'sent')}</span>
          <span><b>{removed}</b> {t('la tirtiray', 'removed')}</span>
        </div>
      </section>

      <div className="filters">
        <input
          className="input"
          placeholder={t('Raadi broker…', 'Search brokers…')}
          value={q}
          onChange={e => setQ(e.target.value)}
        />
        <select className="select" value={cat} onChange={e => setCat(e.target.value)} aria-label="Category">
          <option value="">{t('Nooc kasta', 'All categories')}</option>
          {CATEGORIES.map(c => (
            <option key={c.id} value={c.id}>{lang === 'so' ? c.so : c.en}</option>
          ))}
        </select>
        <select className="select" value={status} onChange={e => setStatus(e.target.value)} aria-label="Status">
          <option value="">{t('Xaalad kasta', 'Any status')}</option>
          {STATUSES.map(s => (
            <option key={s.id} value={s.id}>{lang === 'so' ? s.so : s.en}</option>
          ))}
        </select>
        <div className="chips">
          {(Object.keys(REGION_LABEL) as Broker['region'][]).map(r => (
            <button
              key={r}
              className={`chip ${regions.has(r) ? 'on' : ''}`}
              onClick={() => {
                const next = new Set(regions)
                if (next.has(r)) next.delete(r)
                else next.add(r)
                setRegions(next)
              }}
            >
              {REGION_LABEL[r]}
            </button>
          ))}
        </div>
      </div>

      <p className="muted small">
        {t(`${list.length} broker oo liiska ku jira.`, `${list.length} brokers in view.`)}{' '}
        {t(
          'Ma hubin karno inaad ku jirto mid kasta — link kasta waxay kuu sheegaysaa.',
          'We cannot confirm you appear on each one — every link shows you.',
        )}
      </p>

      <div className="rows">
        {list.slice(0, limit).map(b => {
          const st = items[b.id]?.status ?? 'todo'
          return (
            <div
              key={b.id}
              className="row"
              role="button"
              tabIndex={0}
              onClick={() => setOpen(b)}
              onKeyDown={e => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setOpen(b)
                }
              }}
            >
              <div className="rowMain">
                <div className="rowTitle">
                  <b>{b.name}</b>
                  <span className="badge">{CAT_LABEL[b.category]?.[lang] ?? b.category}</span>
                  {b.verified ? (
                    <span className="badge ok" title={t('la hubiyay', 'verified')}>✓</span>
                  ) : null}
                </div>
                <span className="muted small">
                  {b.parent ?? b.website ?? ''}
                  {b.region !== 'us' ? ` · ${REGION_LABEL[b.region]}` : ''}
                </span>
              </div>
              <select
                className="select sm"
                value={st}
                onClick={e => e.stopPropagation()}
                onChange={e => {
                  const s = e.target.value as Status
                  setItem(b.id, s === 'sent' ? { status: s, sentAt: new Date().toISOString() } : { status: s })
                }}
                aria-label="Status"
              >
                {STATUSES.map(s => (
                  <option key={s.id} value={s.id}>{lang === 'so' ? s.so : s.en}</option>
                ))}
              </select>
              <span className="chev">›</span>
            </div>
          )
        })}
      </div>

      {limit < list.length && (
        <button className="btn" onClick={() => setLimit(limit + 80)}>
          {t('Muuji in ka badan', 'Show more')} ({list.length - limit})
        </button>
      )}

      {open && <Sheet key={open.id} broker={open} onClose={() => setOpen(null)} />}
    </>
  )
}

function Sheet({ broker, onClose }: { broker: Broker; onClose: () => void }) {
  const { profile, items, ai, lang } = useApp()
  const t = useT()
  const letter = useMemo(() => renderLetter(broker, profile), [broker, profile])
  const [body, setBody] = useState(letter.body)
  const [note, setNote] = useState(items[broker.id]?.note ?? '')
  const [scanText, setScanText] = useState('')
  const [scan, setScan] = useState<{ matches: ScanMatch[]; verdict: string } | null>(null)
  const [busy, setBusy] = useState('')
  const [err, setErr] = useState('')
  const [toast, setToast] = useState('')

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const mailto = broker.email
    ? `mailto:${broker.email}?subject=${encodeURIComponent(letter.subject)}&body=${encodeURIComponent(body)}`
    : ''

  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text)
      setToast(t('✓ la nuqulay', '✓ copied'))
      setTimeout(() => setToast(''), 1500)
    } catch {
      setToast(t('Nuqulku wuu guuldareystay', 'Copy failed'))
    }
  }

  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label={broker.name} onClick={onClose}>
      <div className="sheet" onClick={e => e.stopPropagation()}>
        <div className="sheetHead">
          <div>
            <h2>{broker.name}</h2>
            <p className="muted small">
              {CAT_LABEL[broker.category]?.[lang] ?? broker.category}
              {broker.parent ? ` · ${broker.parent}` : ''} · {REGION_LABEL[broker.region]}
            </p>
          </div>
          <button className="btn ghost sm" onClick={onClose} aria-label="Close">✕</button>
        </div>

        {broker.notes && <p className="noteBox">{broker.notes}</p>}
        {broker.verification && (
          <p className="muted small">⚠️ {broker.verification}</p>
        )}

        <div className="cta">
          {broker.opt_out_url && (
            <a className="btn primary" href={broker.opt_out_url} target="_blank" rel="noreferrer noopener">
              {t('Fur bogga tirtirista', 'Open opt-out page')} →
            </a>
          )}
          {broker.website && (
            <a className="btn ghost" href={broker.website} target="_blank" rel="noreferrer noopener">
              {t('Bogga shirkadda', 'Company site')}
            </a>
          )}
        </div>

        <h3>{t('Xaalad', 'Status')}</h3>
        <div className="rowLine">
          <select
            className="select"
            value={items[broker.id]?.status ?? 'todo'}
            onChange={e => {
              const s = e.target.value as Status
              setItem(broker.id, s === 'sent' ? { status: s, sentAt: new Date().toISOString() } : { status: s })
            }}
          >
            {STATUSES.map(s => (
              <option key={s.id} value={s.id}>{lang === 'so' ? s.so : s.en}</option>
            ))}
          </select>
          <input
            className="input"
            placeholder={t('Xusuusin (ikhtiyaari)', 'Note (optional)')}
            value={note}
            onChange={e => {
              setNote(e.target.value)
              setItem(broker.id, { note: e.target.value })
            }}
          />
        </div>

        {broker.email ? (
          <>
            <h3>{t('Codsi diyaar ah (Ingiriisi)', 'Ready request letter (English)')} · {letter.kind.toUpperCase()}</h3>
            <p className="muted small">
              {t(
                'Nuqul oo ku dheji iimaylkaaga. Haddii aad isticmaalayso "Fur iimayl", qoraalka dheer waxaa laga yaabaa inuu go\'o — marka nuqulka ayaa amaan ah.',
                'Copy and paste into your mail app. Long mailto links get truncated by some clients — copying is safer.',
              )}
            </p>
            <textarea className="area tall" value={body} onChange={e => setBody(e.target.value)} />
            <div className="cta">
              <button className="btn" onClick={() => copy(`${letter.subject}\n\n${body}`)}>
                {t('Nuqul', 'Copy')}
              </button>
              <a className="btn" href={mailto}>
                {t('Fur iimayl', 'Open email')}
              </a>
              <button
                className="btn ghost"
                disabled={busy === 'letter'}
                onClick={async () => {
                  setErr('')
                  if (!ai.key) {
                    setErr(t('Marka hore geli fure AI ah (Dejinta).', 'Add an AI key first (Settings).'))
                    return
                  }
                  setBusy('letter')
                  try { setBody(await improveLetter(ai, broker.name, body)) }
                  catch (e) { setErr((e as Error).message) }
                  finally { setBusy('') }
                }}
              >
                {busy === 'letter' ? '…' : t('AI: hagaaji', 'AI: sharpen')}
              </button>
            </div>
            <p className="muted small">to: {broker.email} · subject: {letter.subject}</p>
          </>
        ) : (
          <p className="muted small">
            {t(
              'Brokerkan iimayl ma leh — isticmaal bogga tirtirista.',
              'This broker has no email — use the opt-out page.',
            )}
          </p>
        )}

        <h3>{t('AI hubin: soo dheji bogga', 'AI check: paste the page')}</h3>
        <p className="muted small">
          {t(
            'Ku raadi magacaaga bogga brokerka, nuqul qoraalka natiijada, oo halkan ku dheji. AI waxay sheegaysaa haddii adiga lagu helay.',
            'Search your name on the broker site, copy the result page text, paste it here. AI tells you whether the listing is you.',
          )}
        </p>
        <textarea
          className="area"
          value={scanText}
          onChange={e => setScanText(e.target.value)}
          placeholder={t('Soo dheji qoraalka bogga halkan…', 'Paste the page text here…')}
        />
        <div className="cta">
          <button
            className="btn"
            disabled={busy === 'scan' || !scanText.trim()}
            onClick={async () => {
              setErr('')
              if (!ai.key) {
                setErr(t('Marka hore geli fure AI ah (Dejinta).', 'Add an AI key first (Settings).'))
                return
              }
              setBusy('scan')
              try { setScan(await scanPage(ai, broker.name, profile, scanText)) }
              catch (e) { setErr((e as Error).message) }
              finally { setBusy('') }
            }}
          >
            {busy === 'scan' ? '…' : t('Hubi', 'Check')}
          </button>
        </div>

        {scan && (
          <div className="scanOut">
            <b>
              {scan.verdict === 'match'
                ? t('Waa adiga — codso tirtiris.', 'Matches you — request removal.')
                : scan.verdict === 'maybe'
                  ? t('Waxaa laga yaabaa — hubi faahfaahinta.', 'Maybe you — check the details.')
                  : t('Waxba laguma helin.', 'No match found.')}
            </b>
            {scan.matches.map((m, i) => (
              <div key={i} className="match">
                <span>{m.name}{m.location ? ` — ${m.location}` : ''}</span>
                <span className="muted">{m.confidence}%{m.reasons ? ` · ${m.reasons}` : ''}</span>
              </div>
            ))}
          </div>
        )}

        {err && <p className="error">{err}</p>}
        {toast && <p className="toast">{toast}</p>}
      </div>
    </div>
  )
}
