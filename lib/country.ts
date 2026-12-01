'use client'
import { useEffect, useState } from 'react'

// UK / India. Auto-picked from the visitor's time zone (India time → India); a choice
// in the country dropdown is remembered on this device and wins.
export type Country = 'UK' | 'IN'
const KEY = 'dni-country'
const EVT = 'dni-country-change'

// India pricing: one plan, rolling monthly (≈ £80/month). Source of truth for the site.
export const INDIA_PLAN = { monthly: 9999, label: 'Unlimited trainers & clients' }
export const rupees = (n: number) => '₹' + n.toLocaleString('en-IN')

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

// Text that differs by country, usable from server components.
export function ByCountry({ uk, india }: { uk: string; india: string }) {
  return useCountry() === 'IN' ? india : uk
}
