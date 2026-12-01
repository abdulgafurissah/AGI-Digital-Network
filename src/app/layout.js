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

export const metadata = {
  title: 'AGI Network | Branding, Market Research & Digital Marketing',
  description: 'Strategic branding, market research, and digital marketing studio crafting unmistakable identities and high-converting campaigns.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${instrumentSerif.variable}`}>
      <body>
        <Providers>
          <GlobalLayout>
            {children}
          </GlobalLayout>
        </Providers>
      </body>
    </html>
  );
}
