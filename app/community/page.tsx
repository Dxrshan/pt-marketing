import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import BreadcrumbJsonLd from '@/components/BreadcrumbJsonLd'
import { Reveal } from '@/components/fx'

// Community partnership: Doorway, Nuneaton (registered charity 1176552).
// A real partner, named with the founder's say-so. Keep it short and factual.

export const metadata: Metadata = {
  title: 'Community: our partnership with Doorway, Nuneaton',
  description: 'DNI Studios gives its data and automation skills free of charge to Doorway, a Nuneaton charity supporting young people facing homelessness.',
  alternates: { canonical: '/community' },
  openGraph: {
    title: 'DNI Studios × Doorway, Nuneaton', url: '/community', siteName: 'DNI Studios', type: 'website', locale: 'en_GB',
    images: [{ url: '/og-image.png?v=4', width: 1200, height: 630, alt: 'DNI Studios' }],
  },
}

const TAGS = ['Data insight', 'Compliance dashboard', 'Automation']

export default function CommunityPage() {
  return (
    <main style={{ background: '#050607' }}>
      <BreadcrumbJsonLd name="Community" path="/community" />
      <Nav />

      <section style={{ minHeight: '100svh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '140px 24px 100px', position: 'relative', overflow: 'hidden', textAlign: 'center' }}>
        <div className="glow-orb glow-blue" style={{ width: 760, height: 760, top: '50%', left: '50%', transform: 'translate(-50%, -50%)', opacity: 0.22 }} />

        <div style={{ position: 'relative', maxWidth: 980 }}>
          <Reveal>
            <div className="eyebrow" style={{ marginBottom: 28, justifyContent: 'center' }}>Community partner</div>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 style={{ fontSize: 'clamp(54px, 10vw, 132px)', fontWeight: 900, letterSpacing: '-0.05em', lineHeight: 0.95 }}>
              <span className="steel-text">DNI</span>
              <span style={{ color: 'var(--text-muted)', fontWeight: 300, margin: '0 0.18em' }}>×</span>
              <span className="spectrum-text">Doorway</span>
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p style={{ fontSize: 'clamp(18px, 2vw, 22px)', lineHeight: 1.55, color: 'var(--text-muted)', maxWidth: 600, margin: '32px auto 0' }}>
              We give our skills free to Doorway, a Nuneaton charity helping young people facing homelessness.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center', marginTop: 36 }}>
              {TAGS.map(t => (
                <span key={t} style={{ padding: '9px 18px', borderRadius: 999, border: '1px solid rgba(255,255,255,0.12)', background: 'rgba(255,255,255,0.03)', fontSize: 14, color: 'rgba(255,255,255,0.82)' }}>{t}</span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.32}>
            <a href="https://www.doorway.org.uk" target="_blank" rel="noopener noreferrer" className="btn-ghost"
              style={{ display: 'inline-block', marginTop: 44, padding: '15px 28px', borderRadius: 999, fontSize: 15, fontWeight: 600, textDecoration: 'none' }}>
              Visit Doorway →
            </a>
          </Reveal>
        </div>
      </section>

      <Footer />
    </main>
  )
}
