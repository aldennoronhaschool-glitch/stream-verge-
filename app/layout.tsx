import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Stream-Verge',
  description: 'Live streaming hub with updates and community.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1 container-page py-8">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

