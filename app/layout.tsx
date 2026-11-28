import SyncListener from '@/components/SyncListener';
import { Toaster } from '@/components/ui/toaster';
import { InvoiceProvider } from '@/contexts/InvoiceProvider';
import { cn } from '@/lib/utils';
import type { Metadata } from 'next';
import { GoogleAnalytics } from '@next/third-parties/google'
import './globals.css';
import { PlanProvider } from '@/contexts/PlanProvider';

const baseURL = process.env.NEXT_PUBLIC_BASE_URL || 'https://quinvox.app';

export const metadata: Metadata = {
  title: {
    default: 'Free Invoice Generator & Invoicing Software | Quinvox',
    template: '%s | Quinvox',
  },
  description: 'Create professional invoices under 60s with Quinvox. A free invoice generator too and invoicing software for small businesses and freelancers. ',
  keywords: [
    'invoice generator',
    'invoice generator tool',
    'free invoicing software',
    'free online invoice generator',
    'PDF invoice maker',
  ],
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  alternates: {
    canonical: '/'
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Quinvox — Free Invoice Generator Tool & Invoicing Software',
    description:
      'Create professional PDF invoices in under 60 seconds with Quinvox. A free invoice generator tool and invoicing software for small businesses and freelancers.',
    url: baseURL,
    siteName: 'Quinvox',
    images: [
      {
        url: '/og-image.webp',
        width: 1200,
        height: 630,
        alt: 'Quinvox Free Online Invoice Generator',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Quinvox — Free Invoice Generator Tool & Invoicing Software',
    description:
      'Create professional PDF invoices in under 60 seconds with Quinvox. A free invoicing software for small businesses and freelancers.',
    images: ['/og-image.webp'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={cn('font-body antialiased min-h-screen bg-background text-foreground flex flex-col')}>
        <InvoiceProvider>
          <PlanProvider>
            <SyncListener />
            {children}
          </PlanProvider >
        </InvoiceProvider>
        <Toaster />
        <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID || ''} />
      </body>
    </html>
  );
}
