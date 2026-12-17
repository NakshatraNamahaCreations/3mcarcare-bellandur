import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Poppins } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingButtons from '@/components/FloatingButtons';
import { site } from '@/lib/site';
import './globals.css';

const display = Plus_Jakarta_Sans({
  variable: '--font-display',
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
});

const body = Poppins({
  variable: '--font-body',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `Premium 3M Car Care Studio in ${site.location}, Bengaluru | PPF, Ceramic Coating & Detailing`,
    template: `%s | 3M Car Care Studio ${site.location}`,
  },
  description: `3M Car Care Studio ${site.location}, opposite RMZ Ecoworld — 3M Paint Protection Film, Graphene & Ceramic Coating, Sun Control Film, Car Detailing, Interior Cleaning, Anti-Corrosion and Car Mats.`,
  icons: { icon: '/images/icon.png' },
  openGraph: {
    type: 'website',
    siteName: `3M Car Care Studio ${site.location}`,
    images: ['/images/hero-banner.png'],
  },
  verification: { google: 'Y0eSKbnIc6MNRImTv4lcxh0CJgRwXoo5MAtIVQ8uwWA' },
};

// Google tag (Tag Manager container)
const gtmId = 'GTM-PCHPND67';

const localBusiness = {
  '@context': 'https://schema.org',
  '@type': 'AutoRepair',
  name: `3M Car Care Studio ${site.location}`,
  image: `${site.url}/images/hero-banner.png`,
  url: site.url,
  telephone: site.phone,
  email: site.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: '6B, opposite RMZ Ecoworld, Bellandur',
    addressLocality: 'Bengaluru',
    addressRegion: 'Karnataka',
    postalCode: '560103',
    addressCountry: 'IN',
  },
  geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
  hasMap: site.directions,
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '09:00',
    closes: '20:00',
  },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script async src={`https://www.googletagmanager.com/gtm.js?id=${gtmId}`} />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingButtons />
      </body>
    </html>
  );
}
