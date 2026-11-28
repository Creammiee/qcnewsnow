import type { Metadata } from 'next';
import './globals.css';
import { NewsProvider } from '@/context/NewsContext';
import Header from '@/components/Header';
import BreakingTicker from '@/components/BreakingTicker';
import ArticleReaderModal from '@/components/ArticleReaderModal';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'QC News Now - 5th District of Quezon City | Novaliches & Fairview',
  description:
    'Real-time hyper-local news, community advisories, traffic updates, health advisories, and local governance reports across the 14 barangays of District 5, Quezon City.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-slate-50 antialiased text-slate-900">
        <NewsProvider>
          <Header />
          <BreakingTicker />
          <main className="flex-1">{children}</main>
          <ArticleReaderModal />
          <Footer />
        </NewsProvider>
      </body>
    </html>
  );
}
