import type { Metadata, Viewport } from 'next'
import { Syne, IBM_Plex_Mono } from 'next/font/google'
import './globals.css'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-syne',
})

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-ibm-plex-mono',
})

export const metadata: Metadata = {
  title: 'Arfan Azman — Full Stack Developer',
  description:
    'Software Engineer with 5+ years building enterprise systems, IoT integrations, and scalable web applications.',
  openGraph: {
    title: 'Arfan Azman — Full Stack Developer',
    description:
      'Software Engineer with 5+ years building enterprise systems, IoT integrations, and scalable web applications.',
    url: 'https://arfanazman.dev',
    siteName: 'Arfan Azman',
    locale: 'en_MY',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${syne.variable} ${ibmPlexMono.variable}`}>
      <body>{children}</body>
    </html>
  )
}
