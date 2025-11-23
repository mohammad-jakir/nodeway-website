import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nodeway.io"),
  title: {
    default: "nodeway. — automate your way.",
    template: "%s | nodeway",
  },
  description:
    "nodeway designs and builds clean, modern automation systems using n8n, Make.com, Zapier and more — so your team can focus on work, not fixing broken workflows.",
  keywords: [
    "nodeway",
    "nodeway.io",
    "workflow automation",
    "business automation",
    "n8n",
    "Make.com",
    "Zapier",
    "automation agency",
    "AI automation",
    "marketing automation",
    "operations automation",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "nodeway. — automate your way.",
    description:
      "nodeway designs and builds clean, modern automation systems using n8n, Make.com, Zapier and more — so your team can focus on work, not fixing broken workflows.",
    url: "/",
    siteName: "nodeway",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/icon-512.png",
        width: 512,
        height: 512,
        alt: "nodeway — automate your way.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "nodeway. — automate your way.",
    description:
      "Automation systems built on n8n, Make.com, Zapier and more — so your team can focus on work, not fixing broken workflows.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/icon-32.png",
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#335EEA",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Facebook Domain Verification */}
        <meta
          name="facebook-domain-verification"
          content="cmbe1l1wsl570vew84lc7kt04etsdg"
        />

        {/* Organization structured data (SEO) */}
        <Script
          id="ld-json-org"
          type="application/ld+json"
          strategy="afterInteractive"
        >
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "nodeway",
            url: "https://nodeway.io",
            logo: "https://nodeway.io/icon-512.png",
          })}
        </Script>

        {/* Google Consent Mode v2 (default: denied) */}
        <Script id="consent-mode" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('consent', 'default', {
              'ad_storage': 'denied',
              'ad_user_data': 'denied',
              'ad_personalization': 'denied',
              'analytics_storage': 'denied'
            });
          `}
        </Script>

        {/* Google Tag Manager */}
        <Script id="gtm-init" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-5PXXGZMX');
          `}
        </Script>
      </head>

      {/* ⚠️ ফন্ট / ডিজাইন ব্লক – একদম অপরিবর্তিত */}
      <body className={`${inter.className} antialiased bg-white text-slate-900`}>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5PXXGZMX"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>

        {/* Pageview event (for GA4 / Ads via GTM) */}
        <Script id="pageview-event" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            window.dataLayer.push({
              event: 'pageview',
              page_path: window.location.pathname
            });
          `}
        </Script>

        {/* Scroll depth tracking (25%, 50%, 75%) */}
        <Script id="scroll-depth" strategy="afterInteractive">
          {`
            (function () {
              let fired25 = false;
              let fired50 = false;
              let fired75 = false;

              function onScroll() {
                var docHeight = document.body.scrollHeight - window.innerHeight;
                if (docHeight <= 0) return;
                var scrollPercent = (window.scrollY / docHeight) * 100;

                window.dataLayer = window.dataLayer || [];

                if (!fired25 && scrollPercent > 25) {
                  window.dataLayer.push({ event: 'scroll_25' });
                  fired25 = true;
                }
                if (!fired50 && scrollPercent > 50) {
                  window.dataLayer.push({ event: 'scroll_50' });
                  fired50 = true;
                }
                if (!fired75 && scrollPercent > 75) {
                  window.dataLayer.push({ event: 'scroll_75' });
                  fired75 = true;
                }
              }

              window.addEventListener('scroll', onScroll);
            })();
          `}
        </Script>

        {children}
      </body>
    </html>
  );
}
