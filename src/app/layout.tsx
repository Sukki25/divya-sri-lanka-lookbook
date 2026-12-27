import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Divya in Sri Lanka — Travel Lookbook',
  description:
    '28 editorial looks across 12 days (30 December 2026 – 10 January 2027), styled from Divya’s own wardrobe.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="min-h-full flex flex-col selection:bg-[var(--accent)] selection:text-white">
        <div
          aria-hidden="true"
          className="film-grain pointer-events-none fixed inset-0 z-50"
        />
        {children}
      </body>
    </html>
  );
}
