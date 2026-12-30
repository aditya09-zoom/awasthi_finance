import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import StickyBottomBar from '@/components/layout/StickyBottomBar';
import FloatingContact from '@/components/common/FloatingContact';
import ApplyModal from '@/components/forms/ApplyModal';
import MotionProvider from '@/components/layout/MotionProvider';
import AnalyticsScripts from '@/components/analytics/AnalyticsScripts';
import JsonLd from '@/components/seo/JsonLd';
import { SITE_URL, SITE_NAME, DEFAULT_OG_IMAGE } from '@/lib/seo/canonical';
import { buildOrganizationSchema, buildWebSiteSchema } from '@/lib/seo/schema';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Trusted Finance Partner — Personal, Home, Business & Vehicle Loans`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    'Discover flexible financial solutions designed around your personal and business goals. Explore Personal, Home, Business, Car, Used Car, Education, Property & Securities loan guidance plus interactive EMI and Overdraft calculators.',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
  openGraph: {
    title: `${SITE_NAME} — Trusted Finance Partner`,
    description:
      'Your Financial Growth Starts With The Right Partner. Explore transparent loan advisory, EMI amortization schedules, and daily overdraft interest planning.',
    type: 'website',
    locale: 'en_IN',
    siteName: SITE_NAME,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 900,
        alt: `${SITE_NAME} — Trusted Finance Partner`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} — Trusted Finance Partner`,
    description:
      'Explore structured loan advisory and interactive EMI & Overdraft calculators with AWASTHI FINANCE.',
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable}`}>
      <body className="min-h-screen flex flex-col font-sans bg-surface text-navy antialiased">
        <noscript>
          <style>{`.af-reveal-safe{opacity:1!important;transform:none!important;}`}</style>
        </noscript>
        <JsonLd data={[buildOrganizationSchema(), buildWebSiteSchema()]} />
        <AnalyticsScripts />
        <MotionProvider>
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
            {children}
          </main>
          <Footer />
          <FloatingContact />
          <ApplyModal />
          <StickyBottomBar />
        </MotionProvider>
      </body>
    </html>
  );
}
