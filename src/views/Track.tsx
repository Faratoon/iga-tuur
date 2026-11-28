import { brokers } from '../lib/brokers'
import { STATUSES } from '../data/meta'
import { setItem, useApp } from '../lib/store'
import { useT } from '../lib/i18n'
import type { Status } from '../lib/types'

const RECHECK_DAYS = 180

export default function Track() {
  const { items, lang } = useApp()
  const t = useT()
  const tracked = brokers.filter(b => items[b.id])

  const counts = STATUSES.map(s => ({
    ...s,
    n: tracked.filter(b => items[b.id].status === s.id).length,
  }))

  const overdue = (id: string) => {
    const it = items[id]
    if (!it?.sentAt || it.status !== 'sent') return false
    return Date.now() - new Date(it.sentAt).getTime() > RECHECK_DAYS * 86_400_000
  }

  const sorted = [...tracked].sort((a, b) => (items[b.id].sentAt ?? '').localeCompare(items[a.id].sentAt ?? ''))

  return (
    <section>
      <h1>{t('Raadraac', 'Tracker')}</h1>
      <p className="muted">
        {t(
          'Broker kasta oo aad taabatay waxay halkan ka muuqataa. Xogta waxay ku harta qalabkaaga; waxaad ka soo dejisan kartaa Dejinta.',
          'Everything you touch shows up here. It stays on your device; export it from Settings.',
        )}
      </p>

      <div className="counts">
        {counts.map(c => (
          <div key={c.id} className={`count ${c.id}`}>
            <b>{c.n}</b>
            <span>{lang === 'so' ? c.so : c.en}</span>
          </div>
        ))}
      </div>

      {tracked.length === 0 && (
        <p className="muted">
          {t('Wali waxba ma aadan calaamadin.', 'Nothing marked yet.')}{' '}
          <a href="#/plan">{t('Tag liiska', 'Go to the list')}</a>
        </p>
      )}

      <div className="rows">
        {sorted.map(b => {
          const it = items[b.id]
          return (
            <div key={b.id} className="row">
              <div className="rowMain">
                <div className="rowTitle">
                  <b>{b.name}</b>
                  {overdue(b.id) && <span className="badge warn">{t('Dib u eeg', 'Recheck')}</span>}
                </div>
                <span className="muted small">
                  {it.sentAt ? new Date(it.sentAt).toLocaleDateString(lang === 'so' ? 'so-SO' : 'en-GB') : ''}
                  {it.note ? ` · ${it.note}` : ''}
                </span>
              </div>
              <select
                className="select sm"
                value={it.status}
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
            </div>
          )
        })}
      </div>

      <p className="muted small">
        {t(
          `Xogtu waxay dib u soo baxdaa 6 bilood kasta — calaamadda "Dib u eeg" waxay ku tusaysaa brokerada in dib loo eego.`,
          `Data tends to reappear every 6 months — the "Recheck" badge marks brokers to revisit.`,
        )}
      </p>
    </section>
  )
}
