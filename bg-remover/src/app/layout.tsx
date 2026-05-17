import type { Metadata } from 'next';
import { ThemeProvider } from '@/providers/theme-provider';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'BGRemover AI - Remove Image Backgrounds Instantly with AI',
    template: '%s | BGRemover AI',
  },
  description:
    'Remove image backgrounds instantly with AI. Professional quality, batch processing, and custom backgrounds. Free to try, no signup required.',
  keywords: [
    'background remover',
    'remove background',
    'AI background removal',
    'transparent background',
    'image editing',
    'photo editor',
    'remove.bg alternative',
  ],
  authors: [{ name: 'BGRemover AI' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://bgremover.ai',
    siteName: 'BGRemover AI',
    title: 'BGRemover AI - Remove Image Backgrounds Instantly with AI',
    description:
      'Remove image backgrounds instantly with AI. Professional quality, batch processing, and custom backgrounds.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'BGRemover AI',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BGRemover AI - Remove Image Backgrounds Instantly',
    description: 'AI-powered background removal in seconds.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen font-sans antialiased custom-scrollbar">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <div className="relative flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1 pt-16 lg:pt-20">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
