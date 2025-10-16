import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { FavoritesProvider } from '@/contexts/favorites-context';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Snapsea - Discover Stunning Photography',
  description:
    'Search and discover millions of high-quality photos from around the world',
  keywords: 'photos, photography, search, images, stock photos',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.className} antialiased`}
        suppressHydrationWarning
      >
        <FavoritesProvider>{children}</FavoritesProvider>
      </body>
    </html>
  );
}
