import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

const ADSENSE_CLIENT_ID = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;

export const metadata: Metadata = {
  title: "Fabloryn Studios — Home of When Hearts Return & Baby Mini World",
  description:
    "Fabloryn Studios (by FA Entertainments): Watch all YouTube & Instagram stories from When Hearts Return and Baby Mini World (Mini & Bobo), commission custom reels, and explore our family apps.",
  keywords: [
    "Fabloryn",
    "Fabloryn Studios",
    "When Hearts Return",
    "Baby Mini World",
    "Mini and Bobo",
    "FA Entertainments",
    "emotional short films",
    "kids learning videos",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {ADSENSE_CLIENT_ID ? (
          <Script
            id="google-adsense"
            async
            strategy="afterInteractive"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`}
            crossOrigin="anonymous"
          />
        ) : null}
      </head>
      <body className="min-h-screen bg-[#FBFBFD] text-[#1D1D1F] antialiased selection:bg-[#0071E3]/15 selection:text-[#0071E3]">
        {children}
      </body>
    </html>
  );
}
