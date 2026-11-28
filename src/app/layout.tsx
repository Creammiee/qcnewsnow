import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'QC News Now - Fast. Accurate. Community. | District 5 & Novaliches',
  description:
    'Clean, real-time community news and advisories covering Quezon City District 5, Fairview, Novaliches, and City Hall updates.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#F8FAFC] text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
