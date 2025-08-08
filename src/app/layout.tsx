import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'NREZA-WEBAPP',
  description: 'A personal webapp for NREZA.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-background">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Figtree:wght@300;500;800&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body font-light text-[16px] text-foreground antialiased">
        <main>{children}</main>
      </body>
    </html>
  );
}
