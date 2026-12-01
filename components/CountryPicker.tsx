'use client'
import { useEffect, useRef, useState } from 'react'
import { useCountry, setCountry, type Country } from '../lib/country'

const UkFlag = () => (
  <svg width="20" height="14" viewBox="0 0 60 42" aria-hidden="true" style={{ borderRadius: 2, display: 'block', flexShrink: 0 }}>
    <clipPath id="cp-uk"><path d="M30,21 h30 v21 z v21 h-30 z h-30 v-21 z v-21 h30 z" /></clipPath>
    <rect width="60" height="42" fill="#012169" />
    <path d="M0,0 L60,42 M60,0 L0,42" stroke="#fff" strokeWidth="8" />
    <path d="M0,0 L60,42 M60,0 L0,42" clipPath="url(#cp-uk)" stroke="#C8102E" strokeWidth="5" />
    <path d="M30,0 v42 M0,21 h60" stroke="#fff" strokeWidth="12" />
    <path d="M30,0 v42 M0,21 h60" stroke="#C8102E" strokeWidth="7" />
  </svg>
)
const InFlag = () => (
  <svg width="20" height="14" viewBox="0 0 60 42" aria-hidden="true" style={{ borderRadius: 2, display: 'block', flexShrink: 0 }}>
    <rect width="60" height="14" fill="#FF9933" /><rect y="14" width="60" height="14" fill="#fff" /><rect y="28" width="60" height="14" fill="#138808" />
    <circle cx="30" cy="21" r="5.2" fill="none" stroke="#000080" strokeWidth="1.4" /><circle cx="30" cy="21" r="1.2" fill="#000080" />
  </svg>
)
const OPTS: { c: Country; name: string; short: string; cur: string; Flag: () => JSX.Element }[] = [
  { c: 'UK', name: 'United Kingdom', short: 'UK', cur: '£ GBP', Flag: UkFlag },
  { c: 'IN', name: 'India', short: 'India', cur: '₹ INR', Flag: InFlag },
]

export default function CountryPicker() {
  const country = useCountry()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const off = (e: Event) => { if (!ref.current?.contains(e.target as Node)) setOpen(false) }
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('pointerdown', off); document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('pointerdown', off); document.removeEventListener('keydown', esc) }
  }, [open])
  const cur = OPTS.find(o => o.c === country) || OPTS[0]
  return (
    <div ref={ref} className="cpick">
      <button type="button" className="cpick-btn" aria-haspopup="listbox" aria-expanded={open} aria-label={`Country: ${cur.name}. Change country`} onClick={() => setOpen(o => !o)}>
        <cur.Flag /><span className="cpick-short">{cur.short}</span>
        <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform .15s' }}><path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      {open && (
        <div className="cpick-menu" role="listbox" aria-label="Choose your country">
          <div className="cpick-head">Choose your country</div>
          {OPTS.map(o => (
            <button key={o.c} type="button" role="option" aria-selected={o.c === country} className={`cpick-opt${o.c === country ? ' on' : ''}`}
              onClick={() => { setCountry(o.c); setOpen(false) }}>
              <o.Flag /><span style={{ flex: 1 }}>{o.name}</span><span className="cpick-cur">{o.cur}</span>
              {o.c === country && <span className="cpick-tick" aria-hidden="true">✓</span>}
            </button>
          ))}
        </div>
      )}
      <style>{`
        .cpick { position: relative; }
        .cpick-btn { display: inline-flex; align-items: center; gap: 7px; height: 38px; padding: 0 12px; border-radius: 999px; cursor: pointer;
          background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.12); color: rgba(255,255,255,0.85);
          font: inherit; font-size: 13.5px; font-weight: 600; transition: border-color .2s, background .2s; }
        .cpick-btn:hover { border-color: rgba(255,255,255,0.28); background: rgba(255,255,255,0.08); }
        .cpick-menu { position: absolute; right: 0; top: calc(100% + 8px); z-index: 200; min-width: 236px; padding: 6px; border-radius: 14px;
          background: #121418; border: 1px solid rgba(255,255,255,0.12); box-shadow: 0 18px 44px rgba(0,0,0,0.6); }
        .cpick-head { font-size: 10.5px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: rgba(255,255,255,0.4); padding: 8px 10px 6px; }
        .cpick-opt { display: flex; align-items: center; gap: 10px; width: 100%; padding: 10px; border: none; border-radius: 9px; background: none;
          color: rgba(255,255,255,0.85); font: inherit; font-size: 14px; text-align: left; cursor: pointer; }
        .cpick-opt:hover, .cpick-opt:focus-visible { background: rgba(255,255,255,0.06); }
        .cpick-opt.on { color: #fff; font-weight: 600; }
        .cpick-cur { font-size: 12px; color: rgba(255,255,255,0.45); }
        .cpick-tick { color: #8ff0bf; font-weight: 800; }
        @media (max-width: 760px) { .cpick-short { display: none; } .cpick-btn { height: 38px; padding: 0 10px; }
          .cpick-menu { position: fixed; left: 16px; right: 16px; top: 88px; min-width: 0; } }
      `}</style>
    </div>
  )
}
