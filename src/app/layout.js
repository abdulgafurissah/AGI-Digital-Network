import { Plus_Jakarta_Sans, Instrument_Serif } from 'next/font/google';
import './globals.css';
import Providers from '@/components/Providers';
import GlobalLayout from '@/components/GlobalLayout';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://aginetwork.com';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'AGI Network | AI Research Automation — From Survey to Story in Days',
    template: '%s | AGI Network',
  },
  description:
    'Automated research systems—survey design, data collection, cleaning, analysis, dashboards, and AI-drafted reports—for NGOs, research firms, and consultancies in Ghana and internationally.',
  keywords: [
    'research automation',
    'survey automation',
    'M&E data automation',
    'market research automation Ghana',
    'AI research reports',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: 'AGI Network',
    title: 'AGI Network | AI Research Automation',
    description:
      'From survey to story in days, not weeks. Automated research systems for NGOs, research firms, and consultancies.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AGI Network | AI Research Automation',
    description:
      'From survey to story in days, not weeks. Automated research systems for NGOs, research firms, and consultancies.',
  },
};

export default function RootLayout({ children }) {
  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'AGI Network',
    url: SITE_URL,
    description:
      'AI Research Automation systems for NGOs, research firms, and consultancies in Ghana and internationally.',
    areaServed: ['Ghana', 'International'],
  };

  return (
    <html lang="en" className={`${jakarta.variable} ${instrumentSerif.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <Providers>
          <GlobalLayout>
            {children}
          </GlobalLayout>
        </Providers>
      </body>
    </html>
  );
}
