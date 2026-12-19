import type { Metadata } from 'next';
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title:
    'GEN-TWIN STTP | Generative AI & Digital Twin Innovations — Sri Sairam Engineering College',
  description:
    'Six-Day Short Term Training Programme (STTP) on GEN-TWIN: Generative AI and Digital Twin Innovations for Intelligent Digital Transformation, organized by the Department of M.Tech. CSE (5 Years Integrated), Powered by Virtusa, at Sri Sairam Engineering College, Chennai.',
  icons: {
    icon: '/assets/sairam-crest.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
