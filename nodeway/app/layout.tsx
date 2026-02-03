import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nodeway.io"),
  title: {
    default: "nodeway — Autonomous Operations Engineering", // Removed dot from text
    template: "%s | nodeway",
  },
  description:
    "nodeway designs and builds automated business systems capable of executing complex workflows without daily micromanagement.", // Removed SaaA reference
  keywords: [
    "AI Engineering",
    "Autonomous Agents",
    "Enterprise Automation",
    "Vibe Coding",
    "System Architecture",
    "nodeway",
  ],
  alternates: {
    canonical: "/",
  },
  // ... keep existing openGraph/twitter/icons configs if needed, or update titles there too
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Keep existing scripts (Facebook, JSON-LD, GTM) unchanged */}
        <meta
          name="facebook-domain-verification"
          content="cmbe1l1wsl570vew84lc7kt04etsdg"
        />
        {/* ... (Keep your existing Script tags here) ... */}
      </head>
      <body className={`${inter.className} antialiased bg-white text-slate-900`}>
        {/* Keep existing noscript/pageview scripts unchanged */}
        {children}
      </body>
    </html>
  );
}