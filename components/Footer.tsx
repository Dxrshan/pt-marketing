'use client'
import BrandLogo from './BrandLogo'
const SOCIALS = [
  { label: 'Instagram', url: 'https://www.instagram.com/dni_studios/',
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" /></svg> },
  { label: 'TikTok', url: 'https://www.tiktok.com/@dni.studios',
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.6 3c.3 2.3 1.7 3.9 4 4.1v3.2c-1.5.1-2.8-.4-4-1.2v6.1c0 3.5-2.5 5.8-5.6 5.8A5.6 5.6 0 0 1 5.4 15.4c0-3.4 3-6 6.6-5.4v3.4c-1.6-.5-3.2.5-3.2 2.1 0 1.3 1 2.3 2.3 2.3 1.4 0 2.3-.9 2.3-2.6V3h3.2z" /></svg> },
]

export default function Footer() {

  // Go to the sign-up form: scroll if it's on this page, otherwise open it on the home page.
  const toSignup = (e: React.MouseEvent) => {
    const el = document.getElementById('waitlist')
    if (!el) return
    e.preventDefault()
    el.scrollIntoView({ behavior: 'smooth' })
  }

  const COLS: { title: string; links: { label: string; href: string; onClick?: (e: React.MouseEvent) => void; external?: boolean }[] }[] = [
    { title: 'Product', links: [
      { label: 'Features', href: '/features' },
      { label: 'How it works', href: '/features#how-it-works' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Log in', href: 'https://app.dnianalytics.com', external: true },
    ] },
    { title: 'Company', links: [
      { label: 'Book a demo', href: '/#waitlist', onClick: toSignup },
      { label: 'Contact us', href: 'mailto:darshan.mashru@dnianalytics.com' },
    ] },
    { title: 'Legal', links: [
      { label: 'Privacy policy', href: '/legal/privacy-policy' },
      { label: 'Terms of service', href: '/legal/terms-of-service' },
      { label: 'Cookie policy', href: '/legal/cookie-policy' },
      { label: 'Data processing (DPA)', href: '/legal/dpa' },
    ] },
  ]

  return (
    <footer style={{ borderTop: '1px solid rgba(255,255,255,0.06)', padding: '80px 24px 0', background: '#050607', overflow: 'hidden' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div className="footer-grid" style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr 1fr 1fr', gap: 48 }}>
          <div>
            <BrandLogo height={40} />
            <p style={{ fontSize: 14.5, color: 'rgba(255,255,255,0.45)', lineHeight: 1.7, maxWidth: 300, marginTop: 20 }}>
              Studio software for personal trainers who are serious about their business.
            </p>
            <div style={{ display: 'flex', gap: 10, marginTop: 22 }}>
              {SOCIALS.map(s => (
                <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`DNI Studios on ${s.label}`} className="social-btn">
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {COLS.map(col => (
            <nav key={col.title} aria-label={col.title}>
              <div className="mono" style={{ fontSize: 11.5, fontWeight: 500, color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase', letterSpacing: '.18em', marginBottom: 18 }}>
                {col.title}
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12 }}>
                {col.links.map(link => (
                  <li key={link.label}>
                    <a className="footer-link" href={link.href} onClick={link.onClick}
                      {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                      {link.label}{link.external && <span aria-hidden="true" style={{ marginLeft: 6, opacity: 0.6 }}>↗</span>}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div style={{ marginTop: 56, paddingTop: 24, borderTop: '1px solid rgba(255,255,255,0.06)', fontSize: 12.5, color: 'rgba(255,255,255,0.3)' }}>
          {`© ${new Date().getFullYear()} DNI Ltd, trading as DNI Analytics · Registered in England & Wales, company no. 15630271`}
        </div>
      </div>
      <div aria-hidden="true" style={{ marginTop: 56, textAlign: 'center', lineHeight: 0.8, overflow: 'hidden' }}>
        <span className="footer-giant" style={{ display: 'inline-block', fontSize: 'clamp(48px, 15vw, 260px)', fontWeight: 800, letterSpacing: '-0.06em', whiteSpace: 'nowrap',
          background: 'linear-gradient(180deg, rgba(255,255,255,0.16), rgba(255,255,255,0.0) 85%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>
          DNI STUDIOS
        </span>
      </div>

      <style>{`
        .social-btn { width: 42px; height: 42px; border-radius: 12px; display: inline-flex; align-items: center; justify-content: center;
          color: rgba(255,255,255,0.7); background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.09); transition: color .2s, background .2s, border-color .2s; }
        .social-btn:hover { color: #fff; background: rgba(255,255,255,0.09); border-color: rgba(255,255,255,0.2); }
        @media (max-width: 760px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; gap: 36px 24px !important; }
          .footer-grid > div:first-child { grid-column: 1 / -1; }
        }
      `}</style>
    </footer>
  )
}
