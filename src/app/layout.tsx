import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Noto_Serif_Bengali,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { weddingConfig } from "@/config/wedding.config";
import { WeddingProvider } from "@/context/WeddingContext";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const notoBengali = Noto_Serif_Bengali({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bengali",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans-ui",
  display: "swap",
});

const siteBaseUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteBaseUrl),
  title: weddingConfig.seo.siteTitle,
  description: weddingConfig.seo.description,
  openGraph: {
    title: weddingConfig.seo.siteTitle,
    description: weddingConfig.seo.description,
    type: "website",
    images: [
      {
        url: weddingConfig.couple.heroIllustration,
        width: 1199,
        height: 1312,
        alt: weddingConfig.seo.siteTitle,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: weddingConfig.seo.siteTitle,
    description: weddingConfig.seo.description,
    images: [weddingConfig.couple.heroIllustration],
  },
};

export const viewport: Viewport = {
  themeColor: "#FAF5EC",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${notoBengali.variable} ${plusJakarta.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#FAF5EC] text-[#1B1410] selection:bg-[#9E1B24]/15 selection:text-[#9E1B24] overflow-x-hidden">
        <WeddingProvider>{children}</WeddingProvider>
      </body>
    </html>
  );
}
