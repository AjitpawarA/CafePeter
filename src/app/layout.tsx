import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { cn } from '@/lib/utils';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'CAFE PETER – Hinjewadi | Premium Café',
  description:
    'Premium coffee, Continental, Italian and Asian cuisine in a calm, stylish ambience—perfect for hangouts and co-working in Hinjewadi, Pune.',
  keywords: ['cafe', 'hinjewadi', 'pune', 'coffee', 'continental', 'italian', 'asian', 'co-working'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="!scroll-smooth">
      <body className={cn('min-h-screen bg-background font-body antialiased', inter.variable)}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
