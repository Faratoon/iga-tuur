import { useState, type ChangeEvent } from 'react'
import { replaceAll, set as save, useApp, wipe } from '../lib/store'
import { testKey } from '../lib/ai'
import { useT } from '../lib/i18n'
import type { AppState } from '../lib/types'

export default function Settings() {
  const state = useApp()
  const { lang, profile, ai, items } = state
  const t = useT()
  const [test, setTest] = useState('')

  const touched = Object.keys(items).length

  function exportAll() {
    const blob = new Blob([
      JSON.stringify({ lang, profile, items, ai: { base: ai.base, model: ai.model } }, null, 2),
    ], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'iga-tuur.json'
    a.click()
    URL.revokeObjectURL(a.href)
  }

  async function importAll(e: ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]
    if (!f) return
    try {
      const n = JSON.parse(await f.text()) as Partial<AppState>
      if (!n.profile || !n.items) throw new Error('bad file')
      replaceAll({ ...state, ...n, ai: { ...ai, ...n.ai }, lang: n.lang === 'en' ? 'en' : 'so' })
      alert(t('La soo rartay.', 'Imported.'))
    } catch {
      alert(t('Faylka lama aqoonsan.', 'That file is not an Iga Tuur export.'))
    }
  }

  return (
    <section className="narrow">
      <h1>{t('Dejinta', 'Settings')}</h1>

      <h3>{t('Luqadda', 'Language')}</h3>
      <div className="chips">
        {(['so', 'en'] as const).map(l => (
          <button key={l} className={`chip ${lang === l ? 'on' : ''}`} onClick={() => save({ lang: l })}>
            {l === 'so' ? 'Soomaali' : 'English'}
          </button>
        ))}
      </div>

      <h3>{t('Xogtaada', 'Your details')}</h3>
      <p className="muted small">
        {profile.fullName || t('weli lama gelin', 'not set yet')} · {touched} {t('broker la taabtay', 'brokers tracked')}
      </p>
      <div className="cta">
        <a className="btn" href="#/setup">{t('Beddel xogtaada', 'Edit details')}</a>
        <button className="btn" onClick={exportAll}>{t('Soo dejiso (JSON)', 'Export (JSON)')}</button>
        <label className="btn ghost">
          {t('Soo rartay', 'Import')}
          <input type="file" accept="application/json" onChange={importAll} hidden />
        </label>
        <button
          className="btn danger"
          onClick={() => {
            if (confirm(t('Ma hubtaa? Xogtaada oo dhan waa la tirtirayaa.', 'Sure? All your data will be erased.'))) wipe()
          }}
        >
          {t('Tirtir wax walba', 'Erase everything')}
        </button>
      </div>

      <h3>{t('AI (ikhtiyaari)', 'AI (optional)')}</h3>
      <p className="muted small">
        {t(
          'Iga Tuur waxay isticmaashaa fure aad adigu keento (OpenAI-compatible). Furaha wuxuu ku harayaa browser-kaaga oo keliya, lagamana soo saaro export-ka.',
          'Iga Tuur uses your own key (OpenAI-compatible). The key stays in your browser and is excluded from exports.',
        )}
      </p>
      <div className="form">
        <label>
          API key
          <input
            type="password"
            value={ai.key}
            onChange={e => save({ ai: { ...ai, key: e.target.value } })}
            placeholder="sk-or-…"
            autoComplete="off"
          />
        </label>
        <label>
          Base URL
          <input value={ai.base} onChange={e => save({ ai: { ...ai, base: e.target.value } })} />
        </label>
        <label>
          Model
          <input value={ai.model} onChange={e => save({ ai: { ...ai, model: e.target.value } })} />
        </label>
        <div className="cta">
          <button
            className="btn"
            onClick={async () => {
              setTest('…')
              try {
                const r = await testKey(ai)
                setTest(t(`✓ wuu shaqeeyaa: ${r.slice(0, 40)}`, `✓ works: ${r.slice(0, 40)}`))
              } catch (e) {
                setTest(`✕ ${(e as Error).message}`)
              }
            }}
          >
            {t('Tijaabi', 'Test')}
          </button>
          {test && <span className="muted small">{test}</span>}
        </div>
      </div>

      <h3>{t('Ku saabsan', 'About')}</h3>
      <p className="muted small">
        {t(
          'Iga Tuur waa qalab furan (MIT). Liiska brokerada iyo qoraallada sharci waxaa laga soo xigtay eraser. Ma aha talo sharci — hubi sharciga dalalkaaga.',
          'Iga Tuur is open source (MIT). The broker list and legal letters come from eraser. Not legal advice — check your local law.',
        )}
      </p>
      <p className="muted small">
        <a href="https://github.com/Faratoon/iga-tuur" target="_blank" rel="noreferrer noopener">GitHub</a>
        {' · '}
        <a href="https://github.com/drumandbytes/eraser" target="_blank" rel="noreferrer noopener">eraser (MIT)</a>
      </p>
    </section>
  )
}
