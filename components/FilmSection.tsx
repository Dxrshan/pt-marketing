'use client'
// "The film": the 35s DNI Studios ad. Loads only when near the viewport, plays muted
// while on screen, with a sound toggle. Phones get the vertical 9:16 cut.
import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1] as const

export default function FilmSection() {
  const wrap = useRef<HTMLDivElement>(null)
  const vid = useRef<HTMLVideoElement>(null)
  const inView = useInView(wrap, { margin: '200px 0px' })
  const reduce = useReducedMotion()
  const [narrow, setNarrow] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [muted, setMuted] = useState(true)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 640px)')
    const on = () => setNarrow(mq.matches)
    on(); mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  useEffect(() => {
    const v = vid.current; if (!v) return
    if (inView) {
      if (!loaded) setLoaded(true)
      if (!reduce || !muted) v.play().catch(() => {})
    } else v.pause()
  }, [inView, loaded, reduce, muted])

  const toggleSound = () => {
    const v = vid.current; if (!v) return
    if (muted) { v.currentTime = 0; v.muted = false; setMuted(false); v.play().catch(() => {}) }
    else { v.muted = true; setMuted(true) }
  }

  const src = narrow ? '/dni-film-vertical.mp4' : '/dni-film.mp4'
  const poster = narrow ? '/dni-film-vertical.webp' : '/dni-film.webp'

  return (
    <section id="film" style={{ position: 'relative', background: '#050607', padding: 'clamp(80px, 12vh, 140px) 5vw', overflow: 'hidden' }}>
      <div aria-hidden="true" style={{ position: 'absolute', left: '50%', top: '55%', width: '90vw', height: '70vh', transform: 'translate(-50%, -50%)', borderRadius: '50%', background: 'radial-gradient(ellipse at 30% 50%, rgba(47,123,255,0.28), transparent 55%), radial-gradient(ellipse at 70% 50%, rgba(139,92,255,0.26), transparent 55%), radial-gradient(ellipse at 50% 75%, rgba(255,79,163,0.16), transparent 60%)', filter: 'blur(50px)', pointerEvents: 'none' }} />
      <motion.div
        initial={{ y: 30, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.9, ease: EASE }}
        style={{ position: 'relative', textAlign: 'center', marginBottom: 'clamp(28px, 5vh, 52px)' }}
      >
        <p style={{ fontSize: 13, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(242,243,245,0.55)', marginBottom: 14 }}>The film</p>
        <h2 style={{ fontSize: 'clamp(34px, 5vw, 68px)', fontWeight: 750, letterSpacing: '-0.04em', lineHeight: 1.05, color: '#f2f3f5' }}>
          See DNI Studios in <span className="spectrum-text">35 seconds.</span>
        </h2>
      </motion.div>

      <motion.div
        ref={wrap}
        initial={{ y: 60, opacity: 0, scale: 0.96 }} whileInView={{ y: 0, opacity: 1, scale: 1 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 1.1, ease: EASE }}
        style={{
          position: 'relative', margin: '0 auto', width: narrow ? 'min(380px, 88vw)' : 'min(1180px, 92vw)',
          aspectRatio: narrow ? '9 / 16' : '16 / 9', borderRadius: narrow ? 28 : 24, overflow: 'hidden', background: '#000',
          border: '1px solid rgba(255,255,255,0.14)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.2), 0 80px 160px -40px rgba(0,0,0,1), 0 0 120px -30px rgba(139,92,255,0.45)',
        }}
      >
        <video
          key={src} ref={vid} src={loaded ? src : undefined} poster={poster}
          muted={muted} loop playsInline preload="none"
          onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
          aria-label="DNI Studios product film: the trainer dashboard, bookings, plans and payments, and the client app for workouts, food, habits and coach chat"
          style={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover' }}
        />
        <button
          type="button" onClick={toggleSound}
          aria-label={muted ? 'Play with sound' : 'Mute'}
          style={{
            position: 'absolute', right: 16, bottom: 16, display: 'flex', alignItems: 'center', gap: 8,
            padding: '10px 16px', borderRadius: 999, border: '1px solid rgba(255,255,255,0.22)',
            background: 'rgba(10,11,14,0.55)', backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)',
            color: '#f2f3f5', fontSize: 14, fontWeight: 600, cursor: 'pointer',
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M11 5 6 9H3v6h3l5 4V5z" />
            {muted ? <><path d="m22 9-6 6" /><path d="m16 9 6 6" /></> : <><path d="M15.5 8.5a5 5 0 0 1 0 7" /><path d="M19 5a10 10 0 0 1 0 14" /></>}
          </svg>
          {muted ? (playing ? 'Tap for sound' : 'Play with sound') : 'Mute'}
        </button>
      </motion.div>
    </section>
  )
}
