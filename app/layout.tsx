import './globals.css'
import type { Metadata, Viewport } from 'next'
import { ReactNode } from 'react'
import Navigation from '../components/Navigation'
import Providers from '../components/Providers'

export const metadata: Metadata = {
  title: {
    default: 'GroundCraft | Home Services Platform',
    template: '%s | GroundCraft',
  },
  description: 'A platform connecting homeowners with local tradespeople for home repairs, landscaping, and DIY projects.',
  keywords: ['home repair', 'landscaping', 'DIY', 'home improvement', 'tradespeople', 'services'],
  authors: [{ name: 'GroundCraft Team' }],
  creator: 'GroundCraft',
  publisher: 'GroundCraft',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://groundcraft.com',
    siteName: 'GroundCraft',
    title: 'GroundCraft | Home Services Platform',
    description: 'Connect with local professionals for home repairs, landscaping, and DIY projects.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'GroundCraft Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GroundCraft | Home Services Platform',
    description: 'Connect with local professionals for home repairs, landscaping, and DIY projects.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://groundcraft.com',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#0a192f',
}

export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-[#0a192f] text-white">
        <Providers>
          <Navigation />
          {children}
        </Providers>
      </body>
    </html>
  )
}

