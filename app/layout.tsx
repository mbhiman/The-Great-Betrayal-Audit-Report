import type { Metadata } from "next";
import {
  JetBrains_Mono,
  Playfair_Display,
  Source_Serif_4,
} from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const fontDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const fontSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Great Betrayal — India Governance Audit 1947–2014",
  description:
    "A formal audit of governance failures, strategic disasters, and institutional decay under Congress-led administrations from 1947 to 2014.",
  keywords: ["India", "Congress", "governance failures", "history", "audit"],
  openGraph: {
    title: "The Great Betrayal — India Governance Audit",
    description: "A comprehensive catalog of national scars from 1947 to 2014.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fontDisplay.variable} ${fontSerif.variable} ${fontMono.variable}`}
      suppressHydrationWarning
    >
      <body className="noise-overlay min-h-screen">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
