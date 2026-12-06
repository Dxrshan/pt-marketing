'use client'
import BrandLogo from './BrandLogo'
// Real app icons (brand colours), so people recognise them instantly.
const IgIcon = () => (
  <svg viewBox="0 0 48 48" width="100%" height="100%" aria-hidden="true">
    <defs>
      <radialGradient id="ig-grad" cx="0.3" cy="1.07" r="1.25">
        <stop offset="0" stopColor="#fdf497" /><stop offset="0.08" stopColor="#fdf497" />
        <stop offset="0.3" stopColor="#fd5949" /><stop offset="0.6" stopColor="#d6249f" /><stop offset="0.9" stopColor="#285AEB" />
      </radialGradient>
    </defs>
    <rect width="48" height="48" rx="11" fill="url(#ig-grad)" />
    <rect x="11" y="11" width="26" height="26" rx="8" fill="none" stroke="#fff" strokeWidth="3" />
    <circle cx="24" cy="24" r="6.3" fill="none" stroke="#fff" strokeWidth="3" />
    <circle cx="31.6" cy="16.4" r="1.9" fill="#fff" />
  </svg>
)
const TT_NOTE = 'M27.6 9.5c.5 3.3 2.6 5.6 6 5.9v4.6c-2.2.1-4.1-.6-5.9-1.8v8.8c0 5-3.6 8.4-8.1 8.4a8.1 8.1 0 0 1-8.1-8.2c0-4.9 4.3-8.6 9.5-7.8v4.9c-2.3-.7-4.6.7-4.6 3 0 1.9 1.4 3.3 3.3 3.3 2 0 3.3-1.3 3.3-3.7V9.5h4.6z'
const TtIcon = () => (
  <svg viewBox="0 0 48 48" width="100%" height="100%" aria-hidden="true">
    <rect width="48" height="48" rx="11" fill="#000" />
    <path d={TT_NOTE} fill="#25F4EE" transform="translate(-1.2 -1.2)" />
    <path d={TT_NOTE} fill="#FE2C55" transform="translate(1.2 1.2)" />
    <path d={TT_NOTE} fill="#fff" />
  </svg>
)
const SOCIALS = [
  { label: 'Instagram', handle: '@dni_studios', url: 'https://www.instagram.com/dni_studios/', icon: <IgIcon /> },
  { label: 'TikTok', handle: '@dni.studios', url: 'https://www.tiktok.com/@dni.studios', icon: <TtIcon /> },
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
      { label: 'Start free trial', href: '/#waitlist', onClick: toSignup },
      { label: 'Giving back', href: '/giving-back' },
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
        <div className="footer-grid" style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr 1.1fr', gap: 40 }}>
          <div>
            <BrandLogo height={40} />
            <p style={{ fontSize: 14.5, color: 'rgba(255,255,255,0.45)', lineHeight: 1.7, maxWidth: 300, marginTop: 20 }}>
              Studio software for personal trainers who are serious about their business.
            </p>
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

          <nav aria-label="Follow us" className="footer-follow">
            <div className="mono" style={{ fontSize: 11.5, fontWeight: 500, color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase', letterSpacing: '.18em', marginBottom: 18 }}>
              Follow us
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 14 }}>
              {SOCIALS.map(s => (
                <li key={s.label}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`DNI Studios on ${s.label}`} className="social-link">
                    <span className="social-icon">{s.icon}</span>
                    <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.25, minWidth: 0 }}>
                      <span className="social-name">{s.label}</span>
                      <span className="social-handle">{s.handle}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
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
        .social-link { display: inline-flex; align-items: center; gap: 12px; text-decoration: none; }
        .social-icon { width: 48px; height: 48px; flex-shrink: 0; border-radius: 12px; display: block;
          box-shadow: 0 6px 18px rgba(0,0,0,0.45), 0 0 0 1px rgba(255,255,255,0.08); transition: transform .2s ease, box-shadow .2s ease; }
        .social-link:hover .social-icon { transform: translateY(-2px) scale(1.04); box-shadow: 0 10px 24px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.16); }
        .social-name { font-size: 14.5px; color: rgba(255,255,255,0.85); }
        .social-handle { font-size: 12.5px; color: rgba(255,255,255,0.4); }
        .social-link:hover .social-name { color: #fff; }
        /* Tablet: brand across the top, then the four link columns in one row. */
        @media (max-width: 1024px) {
          .footer-grid { grid-template-columns: repeat(4, 1fr) !important; gap: 40px 28px !important; }
          .footer-grid > div:first-child { grid-column: 1 / -1; }
        }
        /* Phone: brand, then Product | Company, then Legal | Follow us side by side. */
        @media (max-width: 760px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; gap: 36px 24px !important; }
        }
      `}</style>
    </footer>
  )
}
