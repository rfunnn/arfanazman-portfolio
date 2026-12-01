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

const siteUrl = 'https://arfanazman-portfolio.ekadku.com'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Arfan Azman — Full Stack Developer',
    template: '%s | Arfan Azman',
  },
  description:
    'Arfan Azman is a Full Stack Developer with 5+ years building enterprise systems, IoT integrations, and scalable web applications. Based in Malaysia.',
  keywords: [
    'Arfan Azman',
    'arfan azman',
    'Full Stack Developer',
    'Software Engineer',
    'Malaysia',
    'Next.js',
    'React',
    'TypeScript',
    'portfolio',
  ],
  authors: [{ name: 'Arfan Azman', url: siteUrl }],
  creator: 'Arfan Azman',
  openGraph: {
    title: 'Arfan Azman — Full Stack Developer',
    description:
      'Arfan Azman is a Full Stack Developer with 5+ years building enterprise systems, IoT integrations, and scalable web applications. Based in Malaysia.',
    url: siteUrl,
    siteName: 'Arfan Azman',
    locale: 'en_MY',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Arfan Azman — Full Stack Developer',
    description:
      'Arfan Azman is a Full Stack Developer with 5+ years building enterprise systems, IoT integrations, and scalable web applications.',
    creator: '@arfanazman',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Arfan Azman',
  url: 'https://arfanazman-portfolio.ekadku.com',
  jobTitle: 'Full Stack Developer',
  description:
    'Full Stack Developer with 5+ years building enterprise systems, IoT integrations, and scalable web applications.',
  sameAs: [
    'https://github.com/arfanazman',
    'https://linkedin.com/in/arfanazman',
  ],
  knowsAbout: ['Next.js', 'React', 'TypeScript', 'Node.js', 'IoT', 'Enterprise Systems'],
  nationality: 'Malaysian',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${syne.variable} ${ibmPlexMono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  )
}
