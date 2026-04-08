import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Digital Atelier | Web Design Moderno e Elegante',
  description: 'Estúdio de design digital que cria sites elegantes, com presença online forte e foco em resultados reais.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className="dark">
      <body>{children}</body>
    </html>
  );
}
