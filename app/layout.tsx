import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'NEXUS | Más tiempo para enseñar',
  description: 'Planificación curricular con inteligencia artificial. Crea documentos pedagógicos alineados al CNEB y recupera tiempo para enseñar.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body>{children}</body></html>;
}
