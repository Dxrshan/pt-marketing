'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SectionHead, Icon, Reveal } from './fx'
import { XmasSaleNote } from './Christmas'
import { useCountry, INDIA_PLAN, rupees } from '../lib/country'

const EASE = [0.22, 1, 0.36, 1] as const

// Source of truth: dni-studio/docs/pricing.md. Yearly = 12 months for the price of 10.
const BILLING = {
  monthly: { label: 'Monthly', saving: null },
  yearly:  { label: 'Yearly',  saving: '2 months free' },
} as const

type Term = keyof typeof BILLING

const PLANS = [
  // `audience` is the big, same-colour line on each card, so a visitor sees which card
  // is for them before reading anything else.
  { id: 'solo',   name: 'Solo',   audience: 'For solo PTs',        who: 'Just you, with unlimited clients',                     monthly: 49, yearly: 490, featured: false },
  { id: 'studio', name: 'Studio', audience: 'For studios & teams', who: 'Your whole team: unlimited trainers, unlimited clients', monthly: 99, yearly: 990, featured: true },
] as const

const pounds = (n: number) => '£' + n.toLocaleString('en-GB', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })

const INCLUDED = [
  'Unlimited clients & sessions',
  'Live session logger with PB tracking',
  'Client app for every client',
  'Daily wellness & progress tracking',
  'AI assistant (staff + client), fair use',
  'Lead pipeline & CRM',
  'Payments, invoicing & receipts',
  'Smart dashboard & action items',
  'Team roles & permissions',
  'Free onboarding, data migration & setup call',
]

export default function PricingSection({ bare = false }: { bare?: boolean }) {
  const [term, setTerm] = useState<Term>('monthly')
  const india = useCountry() === 'IN'

  return (
    <section id="pricing" style={{ padding: '140px 24px', position: 'relative', overflow: 'hidden' }}>
      <div aria-hidden="true" style={{ position: 'absolute', width: 900, height: 700, top: '25%', left: '50%', transform: 'translateX(-50%)', pointerEvents: 'none', filter: 'blur(80px)', opacity: 0.45, background: 'radial-gradient(circle at 30% 40%, #2f7bff, transparent 50%), radial-gradient(circle at 70% 40%, #ff4fa3, transparent 50%), radial-gradient(circle at 50% 75%, #8b5cff, transparent 55%)' }} />

      <div style={{ maxWidth: 920, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {!bare && <SectionHead
          eyebrow="Founding pricing"
          title={india ? 'One plan.' : 'Two plans.'}
          accent="Every feature included."
          sub={india
            ? 'For PTs and studios in India. Unlimited trainers and clients, rolling monthly, cancel any time. No setup fees, no per-seat fees, no surprises.'
            : 'Training clients on your own? Pick Solo. Running a studio with a team? Pick Studio. No setup fees, no per-seat fees, no surprises.'}
        />}

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, marginTop: 28 }}>
          {!india && <XmasSaleNote />}
          {/* Referral offer: pricing page only, styled like the sale note. */}
          {bare && !india && (
            <div className="xmas-note referral-note">
              <span aria-hidden="true">✦</span>
              <span className="referral-text"><strong>Refer a PT, you both get £25 off.</strong> For every PT you refer who signs up and pays, you each get £25 off your next invoice. No limit.</span>
            </div>
          )}
        </div>

        {/* Both versions stay mounted and are shown/hidden: unmounting the cards
            mid-animation when the country switches crashed framer-motion. */}
        <div style={{ display: india ? 'block' : 'none' }}>
          {/* India: one plan, rolling monthly. */}
          <Reveal delay={0.15} style={{ maxWidth: 520, margin: '48px auto 0' }}>
            <div className="spectrum-ring" style={{ borderRadius: 26 }}>
              <div className="pricing-featured" style={{ borderRadius: 25, padding: '34px 32px 30px', display: 'flex', flexDirection: 'column', background: 'radial-gradient(120% 120% at 0% 0%, #1d2026 0%, #111317 45%, #0b0c0f 100%)' }}>
                <div style={{ fontSize: 12.5, fontWeight: 600, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--steel-3)' }}>India plan</div>
                <div className="plan-audience" style={{ fontSize: 'clamp(26px, 3.2vw, 32px)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.1, marginTop: 8 }}>For PTs &amp; studios</div>
                <div style={{ fontSize: 14.5, color: 'rgba(255,255,255,0.78)', marginTop: 8 }}>{INDIA_PLAN.label}</div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 18 }}>
                  <span className="steel-text" style={{ fontSize: 60, fontWeight: 800, letterSpacing: '-0.05em', lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>{rupees(INDIA_PLAN.monthly)}</span>
                  <span style={{ fontSize: 16, color: 'var(--text-muted)' }}>/month</span>
                </div>
                <div style={{ fontSize: 13.5, color: 'var(--text-muted)', marginTop: 8 }}>Rolling monthly · cancel any time</div>
                <a href="/#waitlist" className="btn-spectrum" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, padding: 16, borderRadius: 14, fontSize: 15.5, textDecoration: 'none', marginTop: 26 }}>
                  Book a demo <Icon name="arrow" size={17} />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
        <div style={{ display: india ? 'none' : 'block' }}>
        {/* Billing toggle with sliding pill */}
        <Reveal delay={0.1} style={{ display: 'flex', justifyContent: 'center', marginTop: 48 }}>
          <div role="radiogroup" aria-label="Billing term" style={{ display: 'inline-flex', padding: 5, borderRadius: 999, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.09)' }}>
            {(Object.keys(BILLING) as Term[]).map(t => {
              const on = term === t
              return (
                <button key={t} role="radio" aria-checked={on} onClick={() => setTerm(t)}
                  style={{ position: 'relative', border: 'none', background: 'none', cursor: 'pointer', padding: '10px 20px', borderRadius: 999, fontFamily: 'inherit', fontSize: 14, fontWeight: 650, color: on ? '#0b0c0f' : 'rgba(255,255,255,0.6)', transition: 'color .3s' }}>
                  {on && <motion.span layoutId="term-pill" transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    style={{ position: 'absolute', inset: 0, borderRadius: 999, background: 'linear-gradient(180deg,#fff,#c9ced5)', boxShadow: '0 6px 20px -6px rgba(220,226,235,.5)' }} />}
                  <span style={{ position: 'relative' }}>
                    {BILLING[t].label}
                    {BILLING[t].saving && <span style={{ marginLeft: 6, fontSize: 11, color: on ? '#2f7d4f' : '#8ff0bf' }}>{BILLING[t].saving}</span>}
                  </span>
                </button>
              )
            })}
          </div>
        </Reveal>

        {/* Two plan cards; Studio carries the ring of light. */}
        <div className="plan-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, marginTop: 34, alignItems: 'stretch' }}>
          {PLANS.map((p, i) => {
            const price = term === 'yearly' ? p.yearly : p.monthly
            const card = (
              <div className="pricing-featured" style={{ borderRadius: 25, padding: '34px 32px 30px', height: '100%', boxSizing: 'border-box', display: 'flex', flexDirection: 'column',
                background: p.featured ? 'radial-gradient(120% 120% at 0% 0%, #1d2026 0%, #111317 45%, #0b0c0f 100%)' : 'linear-gradient(180deg, rgba(255,255,255,0.045), rgba(255,255,255,0.015))',
                border: p.featured ? 'none' : '1px solid rgba(255,255,255,0.09)' }}>
                <div style={{ fontSize: 12.5, fontWeight: 600, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--steel-3)' }}>{p.name} plan</div>
                <div className="plan-audience" style={{ fontSize: 'clamp(26px, 3.2vw, 32px)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.1, marginTop: 8 }}>{p.audience}</div>
                <div style={{ fontSize: 14.5, color: 'rgba(255,255,255,0.78)', marginTop: 8 }}>{p.who}</div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 18, height: 72, overflow: 'hidden' }}>
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span key={price}
                      initial={{ y: 50, opacity: 0, filter: 'blur(8px)' }} animate={{ y: 0, opacity: 1, filter: 'blur(0px)', transitionEnd: { filter: 'none' } }} exit={{ y: -50, opacity: 0, filter: 'blur(8px)' }}
                      transition={{ duration: 0.5, ease: EASE }}
                      className="steel-text" style={{ fontSize: 68, fontWeight: 800, letterSpacing: '-0.05em', lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>
                      {pounds(price)}
                    </motion.span>
                  </AnimatePresence>
                  <span style={{ fontSize: 16, color: 'var(--text-muted)' }}>{term === 'yearly' ? '/year' : '/month'}</span>
                </div>
                <div style={{ fontSize: 13.5, color: 'var(--text-muted)', marginTop: 8, minHeight: 21 }}>
                  {term === 'yearly'
                    ? <>Billed once a year · <span style={{ color: '#8ff0bf' }}>save {pounds(p.monthly * 12 - p.yearly)}</span></>
                    : <>Billed monthly · or {pounds(p.yearly)}/year, 2 months free</>}
                </div>
                <div style={{ flex: 1 }} />
                <a href="/#waitlist" className={p.featured ? 'btn-spectrum' : 'btn-ghost'} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, padding: 16, borderRadius: 14, fontSize: 15.5, textDecoration: 'none', marginTop: 26 }}>
                  Book a demo <Icon name="arrow" size={17} />
                </a>
              </div>
            )
            return (
              <Reveal key={p.id} delay={0.15 + i * 0.06} style={{ height: '100%' }}>
                {p.featured ? <div className="spectrum-ring" style={{ borderRadius: 26, height: '100%' }}>{card}</div> : card}
              </Reveal>
            )
          })}
        </div>
        </div>
        <p style={{ fontSize: 13, color: 'var(--text-subtle)', textAlign: 'center', marginTop: 16 }}>Free onboarding, data migration &amp; setup call · 30-day money-back guarantee · No lock-in{india ? '' : ' · Prices exclude VAT'}</p>

        {/* Everything included, on both plans */}
        <Reveal delay={0.2} style={{ marginTop: 22 }}>
          <div className="spot" style={{ padding: '26px 30px' }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: 'var(--steel-3)', textTransform: 'uppercase', letterSpacing: '.16em', marginBottom: 16 }}>Everything included, on both plans</p>
            <div className="incl" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px 24px' }}>
              {INCLUDED.map((item, i) => (
                <motion.div key={item}
                  initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.04, ease: EASE }}
                  style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14.5, color: 'rgba(255,255,255,0.78)' }}>
                  <span style={{ width: 20, height: 20, borderRadius: 7, flexShrink: 0, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: '#0b0c0f', background: 'linear-gradient(180deg,#fff,#b9bec6)' }}>
                    <Icon name="check" size={12} stroke={2.4} />
                  </span>
                  {item}
                </motion.div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="guarantee-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginTop: 18 }}>
          {[
            ['shield', '30-day money-back', 'Not the right fit within 30 days? Full refund of your first payment, no questions.'],
            ['users', 'Free onboarding & setup', 'We migrate your data and set your studio up on a 1:1 call. No setup fees on any plan.'],
          ].map(([icon, t, d], i) => (
            <Reveal key={t} delay={0.1 + i * 0.08}>
              <div className="spot" style={{ padding: '20px 22px', height: '100%' }}>
                <span style={{ color: 'var(--steel-1)' }}><Icon name={icon} size={22} /></span>
                <div style={{ fontSize: 15, fontWeight: 700, marginTop: 10 }}>{t}</div>
                <p style={{ fontSize: 13.5, color: 'var(--text-muted)', lineHeight: 1.6, marginTop: 6 }}>{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 600px) {
          .guarantee-grid, .incl, .plan-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
