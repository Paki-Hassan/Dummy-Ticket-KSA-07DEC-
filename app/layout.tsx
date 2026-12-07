import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, DM_Sans, JetBrains_Mono, Cairo } from 'next/font/google';
import './globals.css';
import 'flag-icons/css/flag-icons.min.css';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const cairoArabic = Cairo({
  subsets: ['arabic'],
  weight: ['600', '700', '800'],
  variable: '--font-cairo',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Dummy Ticket KSA — Verifiable Flight Reservations in 2 Minutes',
  description:
    'Book verifiable flight reservations and onward tickets with live airline PNR codes in 2 minutes for visa applications and flexible travel at dummyticketksa.com.',
  openGraph: {
    title: 'Dummy Ticket KSA — Verifiable Flight Reservations in 2 Minutes',
    description:
      'Instant verifiable flight itineraries with live airline PNR codes starting at 30 SAR for Schengen, UK, US, and global visa applications.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dummy Ticket KSA — Verifiable Flight Reservations in 2 Minutes',
    description:
      'Instant verifiable flight itineraries with live airline PNR codes starting at 30 SAR.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${dmSans.variable} ${jetbrainsMono.variable} ${cairoArabic.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-white text-[#1D2766]" suppressHydrationWarning>
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
