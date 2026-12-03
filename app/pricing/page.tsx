import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import PageIntro from '@/components/PageIntro'
import PricingSection from '@/components/PricingSection'
import PricingFaq from '@/components/PricingFaq'
import EmailCaptureSection from '@/components/EmailCaptureSection'
import Footer from '@/components/Footer'
import BreadcrumbJsonLd from '@/components/BreadcrumbJsonLd'

export const metadata: Metadata = {
  title: 'Personal Trainer Software Pricing & Plans',
  description: 'Simple pricing for PT studios: Solo £49/month for solo PTs, or Studio £99/month for studios and teams (unlimited trainers). Two months free when you pay yearly, free onboarding and setup, 14-day free trial.',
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
        title="Try it free"
        accent="for 14 days."
        intro="Every feature, free for 14 days. Then pick Solo for one trainer or Studio for your whole team. No per-seat fees, and cancel anytime."
      />
      <div style={{ marginTop: -110 }}><PricingSection bare /></div>
      <PricingFaq />
      <EmailCaptureSection />
      <Footer />
    </main>
  )
}
