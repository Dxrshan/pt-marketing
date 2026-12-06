'use client'
// Community partnership: Doorway (Nuneaton charity, reg. 1176552).
// Real partner, named with the founder's say-so. Keep the wording factual.
import { SectionHead, Reveal, SpotlightCard, Icon } from './fx'

const WORK = [
  ['sheet', 'Data & reporting review', 'Working with Doorway’s leadership on what they collect, and how to turn it into clear evidence of the difference they make.'],
  ['shield', 'Property maintenance log', 'A maintenance log and compliance dashboard that gives a clear audit trail for their housing, in line with new renters’ rights rules.'],
  ['bolt', 'Automation, free of charge', 'Cutting the admin that takes staff away from young people, given pro bono by our founder.'],
]

export default function CommunitySection() {
  return (
    <section id="community" style={{ padding: '120px 24px', position: 'relative' }}>
      <div style={{ maxWidth: 1180, margin: '0 auto' }}>
        <SectionHead
          eyebrow="In our community"
          title="Proud to partner with"
          accent="Doorway, Nuneaton."
          sub="Doorway is a local charity supporting young people facing homelessness in Nuneaton. Since 2025 we’ve given our data and automation skills for free, so more of their time goes where it matters."
        />

        <div className="community-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginTop: 64 }}>
          {WORK.map(([icon, t, d], i) => (
            <Reveal key={t} delay={0.1 + i * 0.08}>
              <SpotlightCard style={{ padding: 28, height: '100%' }}>
                <span style={{ color: 'var(--steel-1)' }}><Icon name={icon} size={24} /></span>
                <div style={{ fontSize: 18, fontWeight: 700, marginTop: 14 }}>{t}</div>
                <p style={{ fontSize: 14.5, lineHeight: 1.6, color: 'var(--text-muted)', marginTop: 8 }}>{d}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3}>
          <p style={{ textAlign: 'center', fontSize: 14, color: 'var(--text-muted)', marginTop: 36 }}>
            <a href="https://www.doorway.org.uk" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--steel-1)', textDecoration: 'underline', textUnderlineOffset: 4 }}>
              Find out more about Doorway
            </a>
            {' '}· Registered charity 1176552
          </p>
        </Reveal>
      </div>
      <style>{`
        @media (max-width: 900px) {
          .community-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
