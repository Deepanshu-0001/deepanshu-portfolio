import type {
  Metadata,
  Viewport,
} from 'next';
import '@/app/globals.css';
import {
  Header,
  MobileCta,
  Providers,
  ConsentAnalytics,
} from '@/components/client-shell';
import { Footer } from '@/components/footer';
import { JsonLd } from '@/components/ui';
import { siteConfig } from '@/data/site';
import {
  organizationSchema,
  personSchema,
  profilePageSchema,
  websiteSchema,
} from '@/lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default:
      'Deepanshu Kumar Prajapati — Entrepreneur, Developer and Founder',
    template: '%s | Deepanshu Kumar Prajapati',
  },
  description: siteConfig.description,
  applicationName: siteConfig.name + ' Portfolio',
  authors: [
    {
      name: siteConfig.name,
      url: siteConfig.url,
    },
  ],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: 'technology',
  keywords: siteConfig.keywords,
  alternates: {
    canonical: siteConfig.url,
    types: {
      'application/rss+xml': '/rss.xml',
    },
  },
  openGraph: {
    type: 'website',
    title: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: 'en_IN',
    images: [
      {
        url: '/og.svg',
        width: 1200,
        height: 630,
        alt: siteConfig.name + ' portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.name,
    description: siteConfig.description,
    images: ['/og.svg'],
  },
  icons: {
    icon: '/og.svg',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  colorScheme: 'light dark',
  themeColor: [
    {
      media: '(prefers-color-scheme: light)',
      color: '#f7f9fc',
    },
    {
      media: '(prefers-color-scheme: dark)',
      color: '#050b16',
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <body>
        <Providers>
          <a href="#main-content" className="skip-link">
            Skip to content
          </a>
          <Header />
          <main id="main-content">{children}</main>
          <Footer />
          <MobileCta />
          <ConsentAnalytics />
        </Providers>

        <JsonLd
          data={[
            personSchema(),
            websiteSchema(),
            profilePageSchema(),
            organizationSchema(),
          ]}
        />
      </body>
    </html>
  );
}
