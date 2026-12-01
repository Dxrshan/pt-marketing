'use client'
import { useEffect, useState } from 'react'

// UK / India. Auto-picked from the visitor's time zone (India time → India); a choice
// in the country dropdown is remembered on this device and wins.
export type Country = 'UK' | 'IN'
const KEY = 'dni-country'
const EVT = 'dni-country-change'

// Plan prices per country. India is priced for the Indian market (local PT/gym
// software runs ~₹300–₹3,500/month), not converted from sterling. Yearly = 12 months
// for the price of 10 in both — the norm in both markets.
export const PRICES = {
  UK: { solo: { monthly: 49, yearly: 490 },     studio: { monthly: 99, yearly: 990 } },
  IN: { solo: { monthly: 1499, yearly: 14990 }, studio: { monthly: 3999, yearly: 39990 } },
} as const
export const money = (n: number, c: Country) => c === 'IN'
  ? '₹' + n.toLocaleString('en-IN')
  : '£' + n.toLocaleString('en-GB', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })

function detect(): Country {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone
    if (tz === 'Asia/Kolkata' || tz === 'Asia/Calcutta') return 'IN'
  } catch {}
  return 'UK'
}
function read(): Country {
  try { const v = localStorage.getItem(KEY); if (v === 'UK' || v === 'IN') return v } catch {}
  return detect()
}

export function setCountry(c: Country) {
  try { localStorage.setItem(KEY, c) } catch {}
  window.dispatchEvent(new CustomEvent(EVT, { detail: c }))
}

// Starts as UK (matches the server-rendered page), then switches after mount.
export function useCountry(): Country {
  const [c, setC] = useState<Country>('UK')
  useEffect(() => {
    setC(read())
    const on = () => setC(read())
    window.addEventListener(EVT, on)
    window.addEventListener('storage', on)
    return () => { window.removeEventListener(EVT, on); window.removeEventListener('storage', on) }
  }, [])
  return c
}

