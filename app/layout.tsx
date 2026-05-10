import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";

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
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="noise-overlay min-h-screen">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
