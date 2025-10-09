import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import { Header } from '@/components/Header';
import { Toaster } from '@/components/ui/sonner';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'StartVal - AI-Powered Startup Validation',
  description: 'Validate your startup ideas with AI-powered insights and community feedback.',
  keywords: ['startup', 'validation', 'AI', 'business', 'entrepreneurship'],
  authors: [{ name: 'StartVal Team' }],
  creator: 'StartVal',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://startval.com',
    title: 'StartVal - AI-Powered Startup Validation',
    description: 'Validate your startup ideas with AI-powered insights and community feedback.',
    siteName: 'StartVal',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'StartVal - AI-Powered Startup Validation',
    description: 'Validate your startup ideas with AI-powered insights and community feedback.',
    creator: '@startval',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange={false}
        >
          <div className="min-h-screen bg-background">
            <Header />
            <main className="pt-16">
              {children}
            </main>
            <Toaster />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}