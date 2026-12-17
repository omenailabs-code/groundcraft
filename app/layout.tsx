import './globals.css'
import type { Metadata, Viewport } from 'next'
import { ReactNode } from 'react'
import Navigation from '../components/Navigation'
import Providers from '../components/Providers'

export const metadata: Metadata = {
  title: {
    default: 'GroundCraft — Social Platform',
    template: '%s | GroundCraft',
  },
  description: 'The ultimate platform for horticulture enthusiasts and craftspersons. Connect, share, and grow together.',
  keywords: ['horticulture', 'gardening', 'craftsmanship', 'social platform', 'community', 'home improvement'],
  authors: [{ name: 'GroundCraft Team' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://groundcraft.omenailabs.workers.dev',
    siteName: 'GroundCraft',
    title: 'GroundCraft — Social Platform',
    description: 'The ultimate platform for horticulture enthusiasts and craftspersons',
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
    title: 'GroundCraft — Social Platform',
    description: 'The ultimate platform for horticulture enthusiasts and craftspersons',
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://groundcraft.omenailabs.workers.dev',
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
      <body className="bg-white text-gray-900">
        <Providers>
          <Navigation />
          {children}
        </Providers>
      </body>
    </html>
  )
}

