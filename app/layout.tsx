// app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/nonui/Navbar";
import Footer from "@/components/nonui/Footer";
import { AnalyticsProvider } from "@/components/nonui/AnalyticsProvider";

// Load fonts (unchanged)
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Updated metadata for SEO and social sharing (customize with your details)
export const metadata: Metadata = {
  title: "Josh Singarayer | AI Enabler & Forward Deployed Builder",
  description:
    "I help teams actually use AI: tools shipped for sales, data operations, support and compliance, built with Claude, Claude Code and the latest models.",
  openGraph: {
    title: "Joshua Singarayer | AI Enabler & Forward Deployed Builder",
    description:
      "Tools that teams use every week, built with Claude, Claude Code and the latest models, and measured against a baseline.",
    url: "https://joshthejourneyman.netlify.app/", // Replace with your deployed URL (e.g., Netlify)
    siteName: "Joshua Singarayer's Portfolio",
    images: [
      {
        url: "/og-image.jpg", // Add an open graph image in /public for social previews
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <AnalyticsProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </AnalyticsProvider>
      </body>
    </html>
  );
}
