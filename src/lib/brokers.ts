import brokersJson from '../data/brokers.json'
import type { Broker } from './types'

// Vendored from drumandbytes/eraser (MIT) — data/brokers.yaml, 2026-11.
const WEIGHT: Record<string, number> = {
  'people-search': 100,
  'background-check': 80,
  'requires-id': 60,
  'financial-b2b': 40,
  marketing: 30,
  'device-id-only': 10,
}

export const brokers = (brokersJson as Broker[])
  .slice()
  .sort((a, b) => {
    const s = (x: Broker) =>
      (WEIGHT[x.category] ?? 0) + (x.verified ? 25 : 0) + (x.email ? 5 : 0) + (x.opt_out_url ? 5 : 0)
    return s(b) - s(a) || a.name.localeCompare(b.name)
  })
