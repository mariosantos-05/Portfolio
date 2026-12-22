import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/providers/ThemeProvider';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Mario Santos | Portfolio',
  description:
    'Interactive desktop portfolio of Mario Augusto Vieira dos Santos — Computer Engineering @ UnB, Software Engineering, AI/ML & Autonomous Robotics.',
  openGraph: {
    title: 'Mario Santos | Portfolio',
    description:
      'Computer Engineering @ UnB · Software Engineering, AI/ML, Autonomous Robotics & Digital Illustration.',
    url: 'https://mariodesktop.vercel.app/',
    siteName: 'Mario Desktop',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
