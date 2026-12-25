import { Footer } from '@/components/Footer/Footer';
import { Header } from '@/components/Header/Header';
import { SiteShortcuts } from '@/components/SiteShortcuts/SiteShortcuts';
import { SocialProviderLinks } from '@/components/SocialButtons/SocialButtons';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/sonner';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Anybody, Geist, Geist_Mono } from 'next/font/google';
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import './globals.css';

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });
const anybody = Anybody({ subsets: ['latin'], axes: ['wdth'], variable: '--font-display' });
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-mono' });

const siteUrl = 'https://anthonyhumphreys.dev';
const title = 'Anthony Humphreys | Software Developer';
const description =
  'Mezair, goblins and npm install. Anthony Humphreys is a senior developer at Lancaster University who builds open-source tools and AI projects on his own time.';
const socialImage = {
  url: '/brand/social-poster.jpg',
  width: 1200,
  height: 630,
  alt: 'Mezair, goblins & npm install. Anthony Humphreys, anthonyhumphreys.dev',
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: '%s | Anthony Humphreys',
  },
  description,
  applicationName: 'Anthony Humphreys Portfolio',
  authors: [{ name: 'Anthony Humphreys', url: siteUrl }],
  creator: 'Anthony Humphreys',
  publisher: 'Anthony Humphreys',
  keywords: [
    'Anthony Humphreys',
    'senior developer',
    'software delivery',
    'technical leadership',
    'AWS Solutions Architect Professional',
    'cloud architecture',
    'service design',
    'AI systems',
    'mobile platforms',
    'React Native',
    'Next.js',
    'research software',
    'Lancaster University',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: 'Anthony Humphreys',
    title,
    description,
    images: [socialImage],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [socialImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  minimumScale: 1,
  themeColor: '#0d0b12',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Anthony Humphreys',
    url: siteUrl,
    jobTitle: 'Senior developer',
    sameAs: Object.values(SocialProviderLinks),
    knowsAbout: [
      'Software delivery',
      'AI systems',
      'Mobile platforms',
      'Research software',
      'React Native',
      'Next.js',
      'Cloud delivery',
      'AWS architecture',
      'Technical leadership',
      'Service design',
    ],
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn('font-sans', geist.variable, geistMono.variable, anybody.variable)}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <a
            href="#main-content"
            className="fixed top-3 left-3 z-50 -translate-y-24 rounded-lg bg-foreground px-3 py-2 text-sm font-semibold text-background transition-transform focus-visible:translate-y-0"
          >
            Skip to main content
          </a>
          <Header />
          {children}
          <Footer />
          <SiteShortcuts />
          <Toaster />
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
