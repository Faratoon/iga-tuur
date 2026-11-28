import { useEffect, useState } from 'react'
import { set as save, useApp } from './lib/store'
import { useT } from './lib/i18n'
import Home from './views/Home'
import Setup from './views/Setup'
import Plan from './views/Plan'
import Track from './views/Track'
import Settings from './views/Settings'

const ROUTES = ['home', 'setup', 'plan', 'track', 'settings'] as const
type Route = (typeof ROUTES)[number]

function routeFromHash(): Route {
  const h = window.location.hash.replace(/^#\/?/, '').split('?')[0]
  return (ROUTES as readonly string[]).includes(h) ? (h as Route) : 'home'
}

export default function App() {
  const { lang } = useApp()
  const t = useT()
  const [route, setRoute] = useState<Route>(routeFromHash)

  useEffect(() => {
    const onHash = () => setRoute(routeFromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => { window.scrollTo(0, 0) }, [route])

  const nav: [Route, string, string][] = [
    ['plan', 'Liiska', 'My list'],
    ['track', 'Raadraac', 'Tracker'],
    ['settings', 'Dejinta', 'Settings'],
  ]

  return (
    <div className="app">
      <header className="topbar">
        <a className="brand" href="#/">
          Iga Tuur<span className="dot">.</span>
        </a>
        <nav>
          {nav.map(([r, so, en]) => (
            <a key={r} href={`#/${r}`} className={route === r ? 'on' : ''}>
              {t(so, en)}
            </a>
          ))}
        </nav>
        <button
          className="btn ghost sm"
          onClick={() => save({ lang: lang === 'so' ? 'en' : 'so' })}
          aria-label="Change language"
        >
          {lang === 'so' ? 'EN' : 'SO'}
        </button>
      </header>

      <main>
        {route === 'home' && <Home />}
        {route === 'setup' && <Setup />}
        {route === 'plan' && <Plan />}
        {route === 'track' && <Track />}
        {route === 'settings' && <Settings />}
      </main>

      <footer>
        <p>
          {t(
            'Iga Tuur — qalab furan, bilaash. Xogta brokerada waxaa laga soo xigtay eraser (MIT).',
            'Iga Tuur — open source, free. Broker data from eraser (MIT).',
          )}
        </p>
        <p className="muted">
          {t(
            'Ma aha talo sharci. Xogtaada weligaa browser-kaaga keliya ayay ku hartaa.',
            'Not legal advice. Your data never leaves your browser.',
          )}
        </p>
      </footer>
    </div>
  )
}
