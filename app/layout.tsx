import type {Metadata} from 'next';
import { Inter, Manrope } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
});

export const metadata: Metadata = {
  title: 'HealthFlow CMS | Premium Medical Suite',
  description: 'Manage and track all clinical schedules in real-time.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body suppressHydrationWarning className="bg-[#fcf8ff] text-[#1b1b24] antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}

