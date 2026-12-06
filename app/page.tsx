import Nav from '@/components/Nav'
import { CineHero, ProductReveal, Statement, BeforeAfter, FeatureGallery, BigNumbers } from '@/components/Cinematic'
import { SmoothScroll, Cursor, Magnetic, WordBand } from '@/components/Polish'
import PricingSection from '@/components/PricingSection'
import EmailCaptureSection from '@/components/EmailCaptureSection'
import Footer from '@/components/Footer'
import FilmSection from '@/components/FilmSection'
import CommunitySection from '@/components/CommunitySection'

export default function Home() {
  return (
    <main style={{ background: '#050607' }}>
      <SmoothScroll />
      <Cursor />
      <Magnetic />
      <Nav />
      <CineHero />
      <ProductReveal />
      <FilmSection />
      <Statement />
      <BeforeAfter />
      <WordBand words={['Schedule', 'Track', 'Get paid', 'Grow']} />
      <FeatureGallery />
      <BigNumbers />
      <WordBand words={['Built for PTs', 'Made in the UK', 'No per-seat fees']} reverse />
      <PricingSection />
      <CommunitySection />
      <EmailCaptureSection />
      <Footer />
    </main>
  )
}
