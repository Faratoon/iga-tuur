import { useApp } from './store'

/** t('somali', 'english') picks by current UI language. */
export function useT() {
  const { lang } = useApp()
  return (so: string, en: string) => (lang === 'so' ? so : en)
}
