import type { Metadata, Viewport } from 'next'
import { Geologica } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { DESCRIPTION, GITHUB, LINKEDIN, SITE_URL, TITLE } from '@/components/home/site'
import 'lenis/dist/lenis.css'
import './globals.css'

const geologica = Geologica({ subsets: ['latin'], variable: '--font-geologica' })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'profile',
    url: '/',
    siteName: 'Raif Mondal',
    locale: 'en_IN',
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Raif Mondal, Founder & CEO of IndiQuant, beside a marble head of Zeus cut into forty slabs.' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og.png'],
  },
  icons: { icon: '/icon.svg', apple: '/apple-touch-icon.png' },
}

export const viewport: Viewport = {
  themeColor: '#e7e8e9',
}

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Raif Mondal',
  url: `${SITE_URL}/`,
  jobTitle: 'Founder & CEO',
  worksFor: { '@type': 'Organization', name: 'IndiQuant' },
  address: { '@type': 'PostalAddress', addressLocality: 'Navi Mumbai', addressCountry: 'IN' },
  sameAs: [LINKEDIN, GITHUB],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={geologica.variable}>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
