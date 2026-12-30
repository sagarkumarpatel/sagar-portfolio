import type { Metadata } from 'next';
import { Instrument_Serif, DM_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';
import Header from '@/app/layouts/Header';
import Footer from '@/app/layouts/Footer';

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-display',
  display: 'swap',
  adjustFontFallback: false,
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://sagarkumarpatel.dev'),
  title: {
    default: 'Sagar Kumar Patel | Full Stack Developer',
    template: '%s | Sagar Patel',
  },
  description:
    'Full Stack Developer specializing in React, Node.js, and AI-driven applications. Winner of IIT Hyderabad Tech Expo 2026.',
  keywords: [
    'Full Stack Developer',
    'React Developer',
    'Next.js Expert',
    'Node.js Developer',
    'Software Engineer',
    'Sagar Patel',
    'Portfolio',
  ].join(', '),
  authors: [{ name: 'Sagar Kumar Patel', url: 'https://github.com/sagarkumarpatel' }],
  creator: 'Sagar Kumar Patel',
  publisher: 'Sagar Kumar Patel',
  openGraph: {
    title: 'Sagar Kumar Patel - Full Stack Developer',
    description: 'Building scalable web applications with modern tech stack',
    url: 'https://sagarkumarpatel.dev',
    siteName: 'Sagar Patel Portfolio',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Sagar Patel - Full Stack Developer',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sagar Kumar Patel - Full Stack Developer',
    description: 'Building scalable web applications with modern tech stack',
    images: ['/og-image.jpg'],
    creator: '@sagarkumarpatel',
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
  verification: {
    google: 'your-google-verification-code',
  },
  alternates: {
    canonical: 'https://sagarkumarpatel.dev',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${instrumentSerif.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased min-h-screen flex flex-col">
        <Providers>
          <Header />
          <main id="main-content" className="flex-1 mx-auto w-full max-w-[var(--container-max)] px-[var(--container-pad)]">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
