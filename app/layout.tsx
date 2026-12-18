import type { Metadata, Viewport } from 'next';
import { Inter, Geist } from 'next/font/google';
import { ThemeProvider } from '@/context/ThemeContext';
import { LanguageProvider } from '@/context/LanguageContext';
import LanguageModal from '@/components/LanguageModal';
import './globals.css';
import { cn } from "@/lib/utils";
import { COMPANY } from '@/lib/company';

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const siteUrl = 'https://www.dual-axis.tech';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Dual Axis — Software, Web & AI Solutions | Atindra Technology',
  description:
    'Dual Axis, a brand of Atindra Technology Private Limited, builds websites, web and mobile apps, ERP systems and AI solutions for institutes, trusts, startups and businesses in India.',
  keywords: [
    'web development',
    'web design',
    'AI solutions',
    'mobile app development',
    'ERP development',
    'software company Maharashtra',
    'Atindra Technology',
    'portfolio websites',
    'business websites',
    'Dual Axis',
    'custom websites',
    'responsive design',
  ],
  authors: [{ name: COMPANY.legalName }],
  robots: 'index, follow',
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/images/logo.png',
    shortcut: '/images/logo.png',
    apple: '/images/logo.png',
  },
  openGraph: {
    type: 'website',
    url: siteUrl,
    title: 'Dual Axis — Software, Web & AI Solutions',
    description:
      'Websites, apps, ERP systems and AI solutions by Dual Axis, a brand of Atindra Technology Private Limited.',
    images: [
      {
        url: '/images/logo.png',
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dual Axis — Software, Web & AI Solutions',
    description:
      'Websites, apps, ERP systems and AI solutions by Dual Axis, a brand of Atindra Technology Private Limited.',
    images: ['/images/logo.png'],
  },
};

export const viewport: Viewport = {
  themeColor: '#C07A3D',
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Dual Axis',
  alternateName: 'Dual Axis Software & AI Solutions',
  description:
    'Dual Axis is the software services brand of Atindra Technology Private Limited, building websites, web and mobile apps, ERP systems and AI solutions.',
  url: siteUrl,
  logo: `${siteUrl}/images/logo.png`,
  image: `${siteUrl}/images/logo.png`,
  telephone: '+91-9156906881',
  priceRange: '$$',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'R-2 2154 9C, Keshav Nagar',
    addressLocality: 'Latur',
    addressRegion: 'Maharashtra',
    postalCode: '413512',
    addressCountry: 'IN',
  },
  parentOrganization: {
    '@type': 'Organization',
    name: COMPANY.legalName,
    legalName: COMPANY.legalName,
    identifier: COMPANY.cin,
  },
  sameAs: ['https://github.com/atharva038'],
  knowsAbout: [
    'Web Development',
    'Web Design',
    'Mobile App Development',
    'Artificial Intelligence',
    'Business Automation',
    'ERP Systems',
    'React',
    'Next.js',
  ],
  areaServed: {
    '@type': 'Country',
    name: 'India',
  },
  serviceType: [
    'Website Design',
    'Web Development',
    'Web & Mobile Apps',
    'AI Solutions & Automation',
    'ERP & Management Systems',
    'Portfolio Sites',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={cn("font-sans", geist.variable)}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className={inter.variable} suppressHydrationWarning>
        <ThemeProvider>
          <LanguageProvider>
            {children}
            <LanguageModal />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
