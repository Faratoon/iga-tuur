import { useSyncExternalStore } from 'react'
import type { AppState, Item, Profile } from './types'

const KEY = 'iga-tuur:v1'

export const emptyProfile: Profile = {
  fullName: '', aliases: '', emails: '', phones: '',
  address: '', city: '', state: '', country: '', dob: '',
}

const initial: AppState = {
  lang: 'so',
  profile: emptyProfile,
  items: {},
  ai: { key: '', base: 'https://openrouter.ai/api/v1', model: 'meta-llama/llama-3.3-70b-instruct:free' },
}

function load(): AppState {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return initial
    const p = JSON.parse(raw) as Partial<AppState>
    return {
      ...initial,
      ...p,
      profile: { ...emptyProfile, ...(p.profile || {}) },
      ai: { ...initial.ai, ...(p.ai || {}) },
      items: p.items || {},
    }
  } catch {
    return initial
  }
}

let state = load()
const subs = new Set<() => void>()

function persist() {
  try { localStorage.setItem(KEY, JSON.stringify(state)) } catch { /* private mode */ }
  subs.forEach(f => f())
}

export function set(patch: Partial<AppState>) {
  state = { ...state, ...patch }
  persist()
}

export function setProfile(profile: Profile) {
  state = { ...state, profile }
  persist()
}

export function setItem(id: string, patch: Partial<Item>) {
  const prev = state.items[id] || { status: 'todo' as const }
  state = { ...state, items: { ...state.items, [id]: { ...prev, ...patch } } }
  persist()
}

export function replaceAll(next: AppState) {
  state = { ...initial, ...next }
  persist()
}

export function wipe() {
  state = { ...initial, profile: { ...emptyProfile }, items: {} }
  persist()
}

export function useApp(): AppState {
  return useSyncExternalStore(
    cb => { subs.add(cb); return () => { subs.delete(cb) } },
    () => state,
  )
}
