import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

// KONFIGURASI SEO UTAMA (Gantikan Yoast SEO)
export const metadata: Metadata = {
  metadataBase: new URL('https://username.github.io/solusitraffic'), // Ganti dengan URL GitHub Pages Anda nanti
  title: {
    default: "SolusiTraffic - Jasa SEO & Optimasi Website Jogja Terbaik",
    template: "%s | SolusiTraffic Jogja"
  },
  description: "Tingkatkan traffic website dan omzet bisnis Anda dengan strategi SEO berbasis data. Layanan optimasi Google Maps dan Website nomor 1 di Yogyakarta.",
  keywords: ["Jasa SEO Jogja", "Paket SEO Murah", "Optimasi Google Maps Jogja", "Ahli SEO Yogyakarta", "SolusiTraffic"],
  authors: [{ name: "SolusiTraffic Team" }],
  creator: "SolusiTraffic",
  publisher: "SolusiTraffic",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: "SolusiTraffic - Jasa SEO & Optimasi Website Jogja",
    description: "Spesialis mendatangkan pelanggan organik untuk bisnis di Jogja.",
    url: 'https://username.github.io/solusitraffic',
    siteName: 'SolusiTraffic',
    locale: 'id_ID',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={inter.className}>{children}</body>
    </html>
  );
}