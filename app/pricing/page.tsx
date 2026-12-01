import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import PageIntro from '@/components/PageIntro'
import PricingSection from '@/components/PricingSection'
import PricingFaq from '@/components/PricingFaq'
import EmailCaptureSection from '@/components/EmailCaptureSection'
import Footer from '@/components/Footer'
import BreadcrumbJsonLd from '@/components/BreadcrumbJsonLd'
import { ByCountry } from '@/lib/country'

export const metadata: Metadata = {
  title: 'Personal Trainer Software Pricing & Plans',
  description: 'Simple pricing for PT studios: Solo £49/month for solo PTs, or Studio £99/month for studios and teams (unlimited trainers). Two months free when you pay yearly, free onboarding and setup, 30-day money-back guarantee.',
  alternates: { canonical: '/pricing' },
  openGraph: {
    title: 'DNI Studios Pricing: Solo £49/month, Studio £99/month', url: '/pricing', siteName: 'DNI Studios', type: 'website', locale: 'en_GB',
    images: [{ url: '/og-image.png?v=4', width: 1200, height: 630, alt: 'DNI Studios' }],
  },
}

export default function PricingPage() {
  return (
    <main>
      <BreadcrumbJsonLd name="Pricing" path="/pricing" />
      <Nav />
      <PageIntro
        crumb="Pricing"
        title="Simple pricing for"
        accent="PT studios."
        intro={<ByCountry uk="Every feature on both plans. Solo for one trainer, Studio for your whole team, and no per-seat fees." india="One plan with every feature, unlimited trainers and clients, and no per-seat fees." />}
      />
      <div style={{ marginTop: -110 }}><PricingSection bare /></div>
      <PricingFaq />
      <EmailCaptureSection />
      <Footer />
    </main>
  )
}
