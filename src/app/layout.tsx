import type { Metadata, Viewport } from "next";
import { Anton, Archivo } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/CartProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const display = Anton({ weight: "400", subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Archivo({ subsets: ["latin"], variable: "--font-body", display: "swap" });

const siteUrl = process.env.SITE_URL || "https://snkrchoice.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Snkrchoice · Sneakers in stock on Curaçao", template: "%s · Snkrchoice" },
  description: "ASICS, New Balance, Nike and adidas sneakers in stock on Curaçao. Prices in XCG, secure checkout, delivered to your door.",
  openGraph: {
    title: "Snkrchoice · Sneakers in stock on Curaçao",
    description: "ASICS, New Balance, Nike and adidas sneakers in stock on Curaçao, ready for delivery.",
    images: ["/campaign/hero-new-balance-1000.webp"],
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#f4f2ef" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <CartProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
