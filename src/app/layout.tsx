import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin", "latin-ext"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Blogownik", template: "%s | Blogownik" },
  description: "Blog o frontendzie: React, Next.js i TypeScript.",
  openGraph: {
    type: "website",
    locale: "pl_PL",
    siteName: "Blogownik",
    title: "Blogownik",
    description: "Blog o frontendzie: React, Next.js i TypeScript.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl">
      <body className={inter.className}>
        <Navbar />
        <main className="container">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
