import { useState, type ChangeEvent, type FormEvent } from 'react'
import { COUNTRIES } from '../data/meta'
import { useApp, setProfile } from '../lib/store'
import { useT } from '../lib/i18n'
import type { Profile } from '../lib/types'

export default function Setup() {
  const { profile, lang } = useApp()
  const t = useT()
  const [form, setForm] = useState<Profile>(profile)
  const [error, setError] = useState('')

  const field = (k: keyof Profile) => ({
    value: form[k],
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setForm({ ...form, [k]: e.target.value }),
  })

  function submit(e: FormEvent) {
    e.preventDefault()
    if (!form.fullName.trim()) {
      setError(t('Magaca buuxa waa loo baahan yahay.', 'Full name is required.'))
      return
    }
    if (!form.emails.trim() && !form.phones.trim()) {
      setError(t('Geli ugu yaraan iimayl ama telefoon.', 'Add at least an email or a phone number.'))
      return
    }
    setError('')
    setProfile(form)
    window.location.hash = '#/plan'
  }

  return (
    <section className="narrow">
      <h1>{t('Xogtaada', 'Your details')}</h1>
      <p className="muted">
        {t(
          'Wax walba waxay ku hartaa qalabkaaga (localStorage). Waxaa loo isticmaalaa oo keliya in codsiyada lagu buuxiyo — magaca, iimaylka iyo telefoonka ayaa ku qoran codsiga.',
          'Everything stays on your device (localStorage). It is used only to fill the removal requests — name, email and phone appear in the letter you send.',
        )}
      </p>

      <form className="form" onSubmit={submit}>
        <label>
          {t('Magaca buuxa', 'Full name')} *
          <input {...field('fullName')} autoComplete="name" placeholder="Maxamed Cabdi Xasan" />
        </label>

        <label>
          {t('Magacyo kale oo lagu yaqaan', 'Other names / aliases')}
          <input {...field('aliases')} placeholder="Maxamed A. Xasan, Mohamed Abdi" />
          <small className="muted">
            {t(
              'Soomaalida magacyada waxaa loo qoraa siyaabo kala duwan — geli dhammaan.',
              'Somali names get written in many orders — list them all.',
            )}
          </small>
        </label>

        <div className="two">
          <label>
            {t('Iimaylo', 'Emails')}
            <input {...field('emails')} autoComplete="email" placeholder="a@b.com, c@d.com" />
          </label>
          <label>
            {t('Telefoon', 'Phone numbers')}
            <input {...field('phones')} autoComplete="tel" placeholder="+252 61 234 5678" />
          </label>
        </div>

        <label>
          {t('Ciwaanka', 'Street address')}
          <input {...field('address')} autoComplete="street-address" />
        </label>

        <div className="two">
          <label>
            {t('Magaalo', 'City')}
            <input {...field('city')} autoComplete="address-level2" />
          </label>
          <label>
            {t('Gobol / State', 'State / province')}
            <input {...field('state')} autoComplete="address-level1" placeholder="California" />
          </label>
        </div>

        <div className="two">
          <label>
            {t('Dal', 'Country')}
            <select {...field('country')}>
              <option value="">—</option>
              {COUNTRIES.map(c => (
                <option key={c.code} value={c.code}>
                  {lang === 'so' ? c.so : c.en}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t('Taariikhda dhalashada (ikhtiyaari)', 'Date of birth (optional)')}
            <input {...field('dob')} type="date" />
          </label>
        </div>

        {error && <p className="error">{error}</p>}

        <div className="cta">
          <button className="btn primary" type="submit">
            {t('Sii wad', 'Continue')}
          </button>
          <a className="btn ghost" href="#/plan">
            {t('Ka bood', 'Skip')}
          </a>
        </div>
      </form>
    </section>
  )
}
