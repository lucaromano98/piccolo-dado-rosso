import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import AuthProvider from "@/components/AuthProvider";
import Footer from "@/components/Footer";
import { Inter, Space_Grotesk } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });              // corpo testo (globale)
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" }); // per titoli

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "Piccolo Dado Rosso",
    template: "%s — Piccolo Dado Rosso",
  },
  description: "Associazione LARP: eventi, community e storie.",
  openGraph: {
    title: "Piccolo Dado Rosso",
    description: "Associazione LARP: eventi, community e storie.",
    type: "website",
    siteName: "Piccolo Dado Rosso",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it">
      
      <body className={`${inter.className} ${space.variable} bg-gray-900 text-white`}>
        <AuthProvider>
        <Navbar />
        <main className="min-h-[calc(100vh-3.5rem)]">{children}</main>

        <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
