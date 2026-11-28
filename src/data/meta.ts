// Static lookup tables: EU/UK-EEA membership, category and status labels, country list.

export const EU_UK: Record<string, true> = {
  AT: true, BE: true, BG: true, HR: true, CY: true, CZ: true, DK: true, EE: true,
  FI: true, FR: true, DE: true, GR: true, HU: true, IE: true, IT: true, LV: true,
  LT: true, LU: true, MT: true, NL: true, PL: true, PT: true, RO: true, SK: true,
  SI: true, ES: true, SE: true, NO: true, IS: true, LI: true, GB: true, CH: true,
}

export const CATEGORIES = [
  { id: 'people-search', so: 'Bogagga dadka', en: 'People-search' },
  { id: 'background-check', so: 'Baaritaan taariikh', en: 'Background checks' },
  { id: 'requires-id', so: 'Aqoonsi loo baahan yahay', en: 'ID required' },
  { id: 'financial-b2b', so: 'Maaliyad / B2B', en: 'Financial / B2B' },
  { id: 'marketing', so: 'Xog-iibin / Suuqgeyn', en: 'Data brokers / marketing' },
  { id: 'device-id-only', so: 'Aqoonsiga qalabka', en: 'Device IDs' },
]

export const STATUSES = [
  { id: 'todo', so: 'Ma qorna', en: 'To do' },
  { id: 'sent', so: 'La diray', en: 'Sent' },
  { id: 'removed', so: 'La tirtiray', en: 'Removed' },
  { id: 'reappeared', so: 'Dib u soo noqday', en: 'Reappeared' },
  { id: 'blocked', so: 'Waa lagu xannibay', en: 'Blocked' },
] as const

export const CAT_LABEL: Record<string, { so: string; en: string }> =
  Object.fromEntries(CATEGORIES.map(c => [c.id, c]))

export const STATUS_LABEL: Record<string, { so: string; en: string }> =
  Object.fromEntries(STATUSES.map(s => [s.id, s]))

export const COUNTRIES: { code: string; so: string; en: string }[] = [
  { code: 'SO', so: 'Soomaaliya', en: 'Somalia' },
  { code: 'DJ', so: 'Jabuuti', en: 'Djibouti' },
  { code: 'ET', so: 'Itoobiya', en: 'Ethiopia' },
  { code: 'KE', so: 'Kenya', en: 'Kenya' },
  { code: 'US', so: 'Mareykanka', en: 'United States' },
  { code: 'CA', so: 'Kanada', en: 'Canada' },
  { code: 'GB', so: 'Ingiriiska', en: 'United Kingdom' },
  { code: 'SE', so: 'Iswiidhan', en: 'Sweden' },
  { code: 'NO', so: 'Norway', en: 'Norway' },
  { code: 'DK', so: 'Denmark', en: 'Denmark' },
  { code: 'FI', so: 'Finland', en: 'Finland' },
  { code: 'NL', so: 'Holland', en: 'Netherlands' },
  { code: 'DE', so: 'Jarmal', en: 'Germany' },
  { code: 'FR', so: 'Faransiis', en: 'France' },
  { code: 'IT', so: 'Talyaani', en: 'Italy' },
  { code: 'ES', so: 'Isbaanish', en: 'Spain' },
  { code: 'BE', so: 'Belgium', en: 'Belgium' },
  { code: 'AT', so: 'Awstriya', en: 'Austria' },
  { code: 'CH', so: 'Switzerland', en: 'Switzerland' },
  { code: 'IE', so: 'Ireland', en: 'Ireland' },
  { code: 'PT', so: 'Bortuqiis', en: 'Portugal' },
  { code: 'PL', so: 'Poland', en: 'Poland' },
  { code: 'CZ', so: 'Czechia', en: 'Czechia' },
  { code: 'RO', so: 'Romania', en: 'Romania' },
  { code: 'GR', so: 'Greece', en: 'Greece' },
  { code: 'AU', so: 'Awstraaliya', en: 'Australia' },
  { code: 'NZ', so: 'New Zealand', en: 'New Zealand' },
  { code: 'AE', so: 'Imaaraadka', en: 'UAE' },
  { code: 'SA', so: 'Sacuudi Carabiya', en: 'Saudi Arabia' },
  { code: 'QA', so: 'Qatar', en: 'Qatar' },
  { code: 'KW', so: 'Kuwait', en: 'Kuwait' },
  { code: 'OM', so: 'Cumaan', en: 'Oman' },
  { code: 'YE', so: 'Yemen', en: 'Yemen' },
  { code: 'EG', so: 'Masar', en: 'Egypt' },
  { code: 'TR', so: 'Turkiga', en: 'Türkiye' },
  { code: 'ZA', so: 'Koonfur Afrika', en: 'South Africa' },
  { code: 'IN', so: 'Hindiya', en: 'India' },
  { code: 'PK', so: 'Bakistaan', en: 'Pakistan' },
  { code: 'XX', so: 'Dal kale', en: 'Other country' },
]
