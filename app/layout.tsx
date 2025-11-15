import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans"
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-serif"
});

export const metadata: Metadata = {
  title: "Accrue Flow — Digital Private Banking",
  description:
    "Accrue Flow is the discreet digital private bank for modern wealth. A frictionless platform engineered for institutional trust and enduring value.",
  openGraph: {
    title: "Accrue Flow — Digital Private Banking",
    description:
      "An institutional-grade wealth platform engineered for timeless trust, discretion, and clarity.",
    url: "https://agentic-55505bdd.vercel.app",
    siteName: "Accrue Flow",
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Accrue Flow — Digital Private Banking",
    description:
      "A frictionless platform engineered for institutional trust and enduring value."
  },
  metadataBase: new URL("https://agentic-55505bdd.vercel.app")
};

export const viewport: Viewport = {
  themeColor: "#0c0f1a",
  colorScheme: "dark"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`} suppressHydrationWarning>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
