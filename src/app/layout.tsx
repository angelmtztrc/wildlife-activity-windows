import type { Metadata } from 'next';
import { Geist_Mono } from 'next/font/google';
import './globals.css';
import { GlobalProviders } from '@/components';

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin']
});

export const metadata: Metadata = {
  title: 'Wildlife Insights',
  description:
    'An application that uses the INaturalist database to provide wildlife insights.'
};

export default function MainLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistMono.variable} antialiased font-mono`}>
        <GlobalProviders>{children}</GlobalProviders>
      </body>
    </html>
  );
}
