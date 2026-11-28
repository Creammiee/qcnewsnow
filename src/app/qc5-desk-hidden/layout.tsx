import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'QC5 Ops Desk',
  robots: {
    index: false,
    follow: false,
  },
};

export default function HiddenDeskLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
