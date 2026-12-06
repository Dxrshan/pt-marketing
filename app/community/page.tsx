import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import PageIntro from '@/components/PageIntro'
import Footer from '@/components/Footer'
import BreadcrumbJsonLd from '@/components/BreadcrumbJsonLd'
import { Reveal } from '@/components/fx'

// Community partnership: Doorway, Nuneaton (registered charity 1176552).
// A real partner, named with the founder's say-so. Keep the wording factual.

export const metadata: Metadata = {
  title: 'Community: our partnership with Doorway, Nuneaton',
  description: 'DNI Studios gives its data and automation skills free of charge to Doorway, a Nuneaton charity supporting young people facing homelessness.',
  alternates: { canonical: '/community' },
  openGraph: {
    title: 'DNI Studios × Doorway, Nuneaton', url: '/community', siteName: 'DNI Studios', type: 'website', locale: 'en_GB',
    images: [{ url: '/og-image.png?v=4', width: 1200, height: 630, alt: 'DNI Studios' }],
  },
}

const WORK = [
  { n: '01', t: 'Making sense of their data', d: 'Sitting down with Doorway’s team to look at what they record, and how it can show the real difference their work makes to young people.' },
  { n: '02', t: 'A property maintenance log', d: 'A simple log and dashboard giving a clear audit trail for the homes Doorway manages, in line with new renters’ rights rules.' },
  { n: '03', t: 'Less admin, more time with people', d: 'Automating the repetitive jobs, so staff spend less time on paperwork and more time with the people they support.' },
]

const line = '1px solid rgba(255,255,255,0.08)'

export default function CommunityPage() {
  return (
    <main>
      <BreadcrumbJsonLd name="Community" path="/community" />
      <Nav />
      <PageIntro
        crumb="Community"
        title="Proud to partner with"
        accent="Doorway, Nuneaton."
        intro="Doorway is a local charity supporting young people facing homelessness. We give them our data and automation skills, free of charge."
      />

      {/* Why */}
      <section style={{ padding: '110px 24px 40px' }}>
        <Reveal>
          <blockquote style={{ maxWidth: 860, margin: '0 auto', textAlign: 'center', fontSize: 'clamp(26px, 3.4vw, 40px)', fontWeight: 700, letterSpacing: '-0.025em', lineHeight: 1.25 }}>
            <span className="steel-text">The tools that help a gym run smoothly can help a charity too. </span>
            <span style={{ color: 'var(--text-muted)' }}>So we give our time where it counts, close to home.</span>
          </blockquote>
        </Reveal>
      </section>

      {/* What we do */}
      <section style={{ padding: '70px 24px 40px' }}>
        <div style={{ maxWidth: 980, margin: '0 auto' }}>
          <Reveal>
            <div className="eyebrow" style={{ marginBottom: 28 }}>What we do together</div>
          </Reveal>
          <div style={{ borderTop: line }}>
            {WORK.map((w, i) => (
              <Reveal key={w.n} delay={0.05 + i * 0.07}>
                <div className="work-row" style={{ display: 'grid', gridTemplateColumns: '90px 1fr 1.4fr', gap: 28, alignItems: 'baseline', padding: '34px 0', borderBottom: line }}>
                  <span className="mono" style={{ fontSize: 14, color: 'var(--steel-3)', letterSpacing: '.15em' }}>{w.n}</span>
                  <h2 style={{ fontSize: 'clamp(22px, 2.4vw, 28px)', fontWeight: 750, letterSpacing: '-0.02em', lineHeight: 1.2 }}>{w.t}</h2>
                  <p style={{ fontSize: 16, lineHeight: 1.65, color: 'var(--text-muted)' }}>{w.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* About Doorway */}
      <section style={{ padding: '80px 24px 140px' }}>
        <Reveal>
          <div style={{ maxWidth: 980, margin: '0 auto', borderRadius: 28, border: line, background: 'linear-gradient(160deg, rgba(255,255,255,0.045), rgba(255,255,255,0.01))', padding: 'clamp(32px, 5vw, 56px)', display: 'flex', flexWrap: 'wrap', gap: 32, alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ maxWidth: 560 }}>
              <div className="eyebrow" style={{ marginBottom: 14 }}>About Doorway</div>
              <p style={{ fontSize: 18, lineHeight: 1.65, color: 'var(--text)' }}>
                Based in Nuneaton, Doorway gives young people a safe place to live and the support to build an independent future.
              </p>
              <p style={{ fontSize: 14, color: 'var(--text-muted)', marginTop: 14 }}>Registered charity 1176552</p>
            </div>
            <a href="https://www.doorway.org.uk" target="_blank" rel="noopener noreferrer" className="btn-ghost" style={{ whiteSpace: 'nowrap', padding: '14px 24px', borderRadius: 999, fontSize: 15, fontWeight: 600, textDecoration: 'none' }}>
              Visit doorway.org.uk →
            </a>
          </div>
        </Reveal>
      </section>

      <style>{`
        @media (max-width: 760px) {
          .work-row { grid-template-columns: 1fr !important; gap: 10px !important; }
        }
      `}</style>
      <Footer />
    </main>
  )
}
