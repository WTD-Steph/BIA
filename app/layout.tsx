import type { Metadata } from "next";
import { Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-plex-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bia-site.vercel.app"),
  title: {
    default:
      "Berkat Import Asia — Suku Cadang Impor Truk Ringan & Mobil Penumpang",
    template: "%s · BIA",
  },
  description:
    "Suku cadang impor berkualitas standar internasional untuk Isuzu Elf, Mitsubishi Canter, Hino Dutro, Toyota Hilux/Innova, dan lebih dari 400 produk lain. Kirim ke seluruh Indonesia.",
};

export const viewport = {
  themeColor: "#1E3A8A",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${inter.variable} ${plexMono.variable}`}>
      <body className="font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only absolute left-2 top-2 z-50 rounded-md bg-navy px-4 py-2 text-white focus:not-sr-only focus:outline-none focus:ring-2 focus:ring-amber focus:ring-offset-2"
        >
          Lewati ke konten
        </a>
        {children}
      </body>
    </html>
  );
}
