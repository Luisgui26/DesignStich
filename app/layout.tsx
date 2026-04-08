import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'The Digital Atelier | Bespoke Web Design',
  description: 'Premium digital design studio crafting immersive brand experiences.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
