// app/layout.tsx
import type { Metadata } from "next";
import "@fontsource/jersey-10/latin-400.css";
import "@fontsource-variable/space-grotesk/index.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "./globals.css";

import Navbar from "@/components/nonui/Navbar";
import Footer from "@/components/nonui/Footer";
import { AnalyticsProvider } from "@/components/nonui/AnalyticsProvider";

export const metadata: Metadata = {
  metadataBase: new URL("https://josh-si.netlify.app"),
  title: "Josh Singarayer | AI Builder & Enabler",
  description:
    "I help teams actually use AI: tools shipped for sales, data operations, support and compliance, built with Claude, Claude Code and the latest models.",
  openGraph: {
    title: "Joshua Singarayer | AI Builder & Enabler",
    description:
      "Tools that teams use every week, built with Claude, Claude Code and the latest models, and measured against a baseline.",
    url: "https://josh-si.netlify.app/",
    siteName: "Joshua Singarayer's Portfolio",
    images: [{ url: "/edition.png" }],
    locale: "en_US",
    type: "website",
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: { url: "/mark.svg", type: "image/svg+xml", sizes: "any" },
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body id="top">
        <AnalyticsProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </AnalyticsProvider>
      </body>
    </html>
  );
}
