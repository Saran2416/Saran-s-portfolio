import type { Metadata, Viewport } from 'next';
import LayoutProvider from './LayoutProvider';
import StyledComponentsRegistry from './registry';
import { fontVariables } from './fonts';

export const metadata: Metadata = {
  title: 'S. Saran — Full-Stack Developer',
  description:
    'Portfolio of S. Saran, a full-stack developer in Coimbatore building product interfaces with React, Next.js, Node.js and WebGL.',
  keywords: ['developer', 'portfolio', 'full-stack', 'react', 'nextjs', 'typescript', 'three.js'],
  authors: [{ name: 'S.Saran' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'S. Saran',
    title: 'S. Saran — Full-Stack Developer',
    description:
      'Product interfaces built with React, Next.js, Node.js and WebGL. Selected work, stack and contact.',
  },
};

export const viewport: Viewport = {
  themeColor: '#0C0B0A',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <body>
        <StyledComponentsRegistry>
          <LayoutProvider>{children}</LayoutProvider>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}