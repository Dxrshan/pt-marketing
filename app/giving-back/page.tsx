import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import BreadcrumbJsonLd from '@/components/BreadcrumbJsonLd'
import { Reveal, Counter } from '@/components/fx'

// Community partnership: Doorway, Nuneaton (registered charity 1176552).
// Logo and photos are Doorway's own, used with their permission.
// DRAFT: awaiting Doorway CEO sign-off before going live.

export const metadata: Metadata = {
  title: 'Giving back: our partnership with Doorway, Nuneaton',
  description: 'DNI Studios gives its data and automation skills free of charge to Doorway, a Nuneaton charity supporting young people aged 16 to 25 facing homelessness.',
  alternates: { canonical: '/giving-back' },
  openGraph: {
    title: 'DNI Studios × Doorway, Nuneaton', url: '/giving-back', siteName: 'DNI Studios', type: 'website', locale: 'en_GB',
    images: [{ url: '/og-image.png?v=4', width: 1200, height: 630, alt: 'DNI Studios' }],
  },
}

// Doorway brand colours
const BLUE = '#009bdd'
const ORANGE = '#f39200'
const SITE = 'https://www.doorway.org.uk'

// Figures from Doorway's own site: "Our Impact 2025/2026", "Our Finances"
// (year ending 31 March 2025) and "About Us". Update when they publish new ones.
const STATS: { value: number; suffix?: string; decimals?: number; label: string; count?: boolean }[] = [
  { value: 1997, label: 'supporting young people in Warwickshire since', count: false },
  { value: 33, label: 'young people secured and kept their own home in 2025/26' },
  { value: 164, label: 'housing advice sessions to prevent homelessness in 2025/26' },
  { value: 99.9, suffix: '%', decimals: 1, label: 'of Doorway’s spending goes on charitable work' },
]

export default function GivingBackPage() {
  return (
    <main style={{ background: '#050607' }}>
      <BreadcrumbJsonLd name="Giving back" path="/giving-back" />
      <Nav />

      {/* Hero: full-bleed photo */}
      <section style={{ position: 'relative', minHeight: '100svh', display: 'flex', alignItems: 'flex-end', overflow: 'hidden' }}>
        <img src="/community/doorway-band.webp" alt="" aria-hidden="true"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: '70% 30%' }} />
        <div className="cm-shade" aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(5,6,7,0.92) 0%, rgba(5,6,7,0.7) 40%, rgba(5,6,7,0.1) 75%), linear-gradient(0deg, #050607 0%, rgba(5,6,7,0) 35%)' }} />

        <div style={{ position: 'relative', width: '100%', maxWidth: 1180, margin: '0 auto', padding: '160px 24px 110px' }}>
          <Reveal>
            <div className="cm-lockup">
              <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '.26em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)' }}>Proud community partner of</div>
              <img src="/community/doorway-logo-dark.png" alt="Doorway: Advice, Support, Accommodation" style={{ height: 72, width: 'auto', display: 'block', marginTop: 16 }} />
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 style={{ fontSize: 'clamp(48px, 7.5vw, 104px)', fontWeight: 850, letterSpacing: '-0.045em', lineHeight: 0.98, marginTop: 34, maxWidth: 760, color: '#fff' }}>
              Opening doors <span style={{ color: ORANGE }}>in Nuneaton.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p style={{ fontSize: 'clamp(18px, 1.8vw, 21px)', lineHeight: 1.55, color: 'rgba(255,255,255,0.78)', maxWidth: 520, marginTop: 24 }}>
              We’re proud to support Doorway, the local charity helping young people facing homelessness.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Their mission, our part */}
      <section style={{ padding: '120px 24px' }}>
        <div className="cm-split" style={{ maxWidth: 1180, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(40px, 6vw, 90px)', alignItems: 'center' }}>
          <Reveal>
            <img src="/community/doorway-meet.webp" alt="A support worker meeting with young people" loading="lazy"
              style={{ width: '100%', aspectRatio: '16 / 8', objectFit: 'cover', objectPosition: '50% 60%', borderRadius: 28, display: 'block' }} />
          </Reveal>
          <div>
            <Reveal>
              <div style={{ width: 48, height: 4, borderRadius: 4, background: BLUE }} />
              <p style={{ fontSize: 'clamp(28px, 3.2vw, 42px)', fontWeight: 750, letterSpacing: '-0.03em', lineHeight: 1.15, marginTop: 26, color: '#fff' }}>
                Their mission is “to prevent youth homelessness.”
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p style={{ fontSize: 18, lineHeight: 1.65, color: 'var(--text-muted)', marginTop: 22, maxWidth: 480 }}>
                Behind the scenes, we give our data and tech skills for free, so Doorway’s team spends less time on paperwork and more time with young people.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Stats + call to action */}
      <section style={{ padding: '0 24px 140px' }}>
        <div style={{ maxWidth: 1180, margin: '0 auto' }}>
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: 28 }}>
              <div className="eyebrow" style={{ display: 'inline-flex' }}>Doorway’s impact</div>
            </div>
          </Reveal>
          <div className="cm-stats" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', borderTop: '1px solid rgba(255,255,255,0.1)', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
            {STATS.map((st, i) => (
              <Reveal key={st.label} delay={i * 0.08}>
                <div style={{ padding: '44px 16px', textAlign: 'center' }}>
                  <div style={{ fontSize: 'clamp(40px, 4.6vw, 60px)', fontWeight: 850, letterSpacing: '-0.04em', fontVariantNumeric: 'tabular-nums', color: i === 0 ? '#fff' : i === 3 ? ORANGE : BLUE }}>
                    {st.count === false ? st.value : <Counter to={st.value} suffix={st.suffix} decimals={st.decimals} />}
                  </div>
                  <div style={{ fontSize: 14.5, lineHeight: 1.5, color: 'var(--text-muted)', marginTop: 10, maxWidth: 220, marginLeft: 'auto', marginRight: 'auto' }}>{st.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
          <p style={{ textAlign: 'center', fontSize: 12.5, color: 'rgba(255,255,255,0.4)', marginTop: 16 }}>
            Source: Doorway’s Our Impact 2025/26 and Our Finances reports.
          </p>

          <Reveal delay={0.1}>
            <div style={{ textAlign: 'center', marginTop: 80 }}>
              <p style={{ fontSize: 'clamp(24px, 2.6vw, 32px)', fontWeight: 750, letterSpacing: '-0.025em', color: '#fff' }}>
                Want to help too?
              </p>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginTop: 26 }}>
                <a href={SITE} target="_blank" rel="noopener noreferrer"
                  style={{ padding: '15px 30px', borderRadius: 999, background: ORANGE, color: '#fff', fontWeight: 700, fontSize: 15.5, textDecoration: 'none' }}>
                  Support Doorway →
                </a>
              </div>
              <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 22 }}>Doorway is a registered charity, no. 1176552</p>
            </div>
          </Reveal>
        </div>
      </section>

      <style>{`
        @media (max-width: 860px) {
          .cm-split { grid-template-columns: 1fr !important; }
          .cm-lockup img { height: 56px !important; }
          .cm-shade { background: linear-gradient(0deg, #050607 0%, rgba(5,6,7,0.75) 45%, rgba(5,6,7,0.35) 100%) !important; }
          .cm-stats { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
      <Footer />
    </main>
  )
}
