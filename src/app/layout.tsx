import type { Metadata, Viewport } from 'next';
import './globals.css';

const SITE_URL =
  process.env.URL ||
  process.env.DEPLOY_PRIME_URL ||
  process.env.NEXT_PUBLIC_SITE_URL ||
  'https://gen-twin.netlify.app';

const TITLE =
  'GEN-TWIN STTP | Generative AI & Digital Twin Innovations — Sri Sairam Engineering College';

const SHORT_TITLE = 'GEN-TWIN | 6-Day STTP on Generative AI & Digital Twins';

const DESCRIPTION =
  'Six-Day Short Term Training Programme (STTP) on GEN-TWIN: Generative AI and Digital Twin Innovations for Intelligent Digital Transformation, organized by the Department of M.Tech. CSE (5 Years Integrated), Powered by Virtusa, at Sri Sairam Engineering College, Chennai.';

export const viewport: Viewport = {
  themeColor: '#030b1c',
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'GEN-TWIN',
    'STTP',
    'Generative AI',
    'Digital Twin',
    'IoT',
    'Industry 4.0',
    'Industry 5.0',
    'Sri Sairam Engineering College',
    'M.Tech CSE Integrated',
    'Virtusa',
    'Short Term Training Programme',
    'Chennai',
  ],
  authors: [
    {
      name: 'Department of M.Tech. CSE (5 Years Integrated), Sri Sairam Engineering College',
    },
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/',
    siteName: 'GEN-TWIN STTP — Sri Sairam Engineering College',
    title: SHORT_TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'GEN-TWIN Six Days Training Programme on Generative AI and Digital Twin Innovations at Sri Sairam Engineering College',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SHORT_TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
  icons: {
    icon: [{ url: '/assets/sairam-crest.png', type: 'image/png' }],
    apple: [{ url: '/assets/sairam-crest.png', type: 'image/png' }],
    shortcut: ['/assets/sairam-crest.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@600;700&family=Plus+Jakarta+Sans:wght@700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
