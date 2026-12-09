import type { Metadata } from 'next';
import Script from 'next/script';
import GlowCursor from '@/components/GlowCursor';

export const metadata: Metadata = {
  title: {
    default: 'ARC: Live Activity system for your MacBook notch',
    template: '%s — ARC',
  },
  description:
    'ARC gives ongoing activities a home in the MacBook notch. Music, timers, calendar, downloads and eight more, one keyboard shortcut away. macOS 14 or later.',
  openGraph: {
    title: 'ARC: Live Activity system for your MacBook notch',
    description:
      'Ongoing activities in the MacBook notch. Music, timers, calendar, downloads and more.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ARC: Live Activity system for your MacBook notch',
    description:
      'Ongoing activities in the MacBook notch. Music, timers, calendar, downloads and more.',
  },
  other: {
    'site-kind': 'software',
    'page-type': 'software',
    'theme-color': '#0a0d14',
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
      data-type="software"
      data-radius="soft"
      data-ground="sky"
      data-buttons="pill"
      data-motion=""
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wdth,wght@75..100,400..700&family=DM+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <link rel="stylesheet" href="/assets/system.css" />
        <link rel="stylesheet" href="/assets/ui/cards.css" />
        <link rel="stylesheet" href="/assets/motion/motion.css" />
        <link rel="stylesheet" href="/assets/backgrounds/backgrounds.css" />
        <link rel="stylesheet" href="/assets/layout/layout.css" />
        <link rel="stylesheet" href="/assets/icons/icon.css" />
        <link rel="stylesheet" href="/assets/ui/base.css" />
      </head>
      <body>
        <GlowCursor />
        {children}
        <Script src="/assets/system.js" strategy="afterInteractive" />
        <Script src="/assets/motion/motion.js" strategy="afterInteractive" />
        <Script src="/assets/layout/layout.js" strategy="afterInteractive" />
        <Script src="/assets/ui/ui.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
