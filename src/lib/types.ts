export type Broker = {
  id: string
  name: string
  website?: string
  opt_out_url?: string
  email?: string
  region: 'us' | 'eu' | 'global'
  category: string
  countries?: string[]
  parent?: string
  notes?: string
  verification?: string
  verified?: 1
}

export type Profile = {
  fullName: string
  aliases: string
  emails: string
  phones: string
  address: string
  city: string
  state: string
  country: string
  dob: string
}

export type Status = 'todo' | 'sent' | 'removed' | 'reappeared' | 'blocked'

export type Item = { status: Status; sentAt?: string; note?: string }

export type AiCfg = { key: string; base: string; model: string }

export type AppState = {
  lang: 'so' | 'en'
  profile: Profile
  items: Record<string, Item>
  ai: AiCfg
}
