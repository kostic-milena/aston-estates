import type { Metadata, Viewport } from 'next'
import { Geist, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Aston Estates | Luxury Home Builder',
  description:
    'Discover exceptional living with Aston Estates. Crafting bespoke luxury residences in the most sought-after neighborhoods.',
  keywords: [
    'luxury homes',
    'custom home builder',
    'real estate',
    'penthouse',
    'waterfront property',
  ],
}

export const viewport: Viewport = {
  themeColor: '#0c1821',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${inter.variable}`}>
      <body className="bg-background font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
