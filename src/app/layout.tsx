import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://galaxium-obs.vercel.app'),
  title: 'Galaxium | Cinematic Universe Observatory',
  description: 'Explore the cosmos through a high-fidelity, data-driven scientific observatory. Real-time NASA data, procedural galaxies, and cinematic deep-space exploration.',
  keywords: ['Space', 'Astronomy', 'NASA', 'Next.js', 'React Three Fiber', 'Three.js', 'Observatory', 'Science'],
  authors: [{ name: 'Galaxium Team' }],
  openGraph: {
    title: 'Galaxium | Cinematic Universe Observatory',
    description: 'A premium 3D space exploration platform driven by real-world scientific data.',
    url: 'https://galaxium-obs.vercel.app',
    siteName: 'Galaxium',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Galaxium Cinematic Showcase',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Galaxium | Cinematic Universe Observatory',
    description: 'The definitive cinematic space exploration experience.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  }
};

export const viewport = {
  themeColor: "#030712",
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} antialiased`}>
      <body className="w-full h-full min-h-screen m-0 p-0 overflow-hidden bg-space-black select-none">
        {children}
      </body>
    </html>
  );
}
