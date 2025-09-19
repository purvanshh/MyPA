import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import 'katex/dist/katex.min.css';
import { Toaster } from '@/frontend/components/ui/sonner';
import { ThemeProvider } from '@/frontend/components/ui/ThemeProvider';
import FloatingParticles from '@/frontend/components/ui/FloatingParticles';
import AnimatedGradient from '@/frontend/components/ui/AnimatedGradient';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mypa.space"),
  title: {
    default: 'MyPA',
    template: '%s - MyPA',
  },
  description: 'Your Personal AI Assistant',
  twitter: {
    card: 'summary_large_image',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en' suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute='class'
          defaultTheme='system'
          enableSystem
          disableTransitionOnChange
        >
          <AnimatedGradient />
          <FloatingParticles />
          <div className="relative z-10">
            {children}
          </div>
          <Toaster richColors position='top-right' />
        </ThemeProvider>
      </body>
    </html>
  );
}
