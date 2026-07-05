// app/layout.tsx
import type { Metadata } from "next";
import { Outfit, JetBrains_Mono } from "next/font/google";
import Script from "next/script"; // Import the native Next.js Script engine
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

export const metadata: Metadata = {
  title: "VinShift | Global VIN Decoder & Exploded Parts Catalog",
  description: "Free universal VIN lookup tool. Discover factory specifications, dynamic exploded parts catalog drawings, and background history checks for global vehicles.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // Global Platform Structural Schema (SoftwareApplication)
  const softwareApplicationSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "VinShift Tool Suite",
    "operatingSystem": "All",
    "applicationCategory": "BusinessApplication",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    }
  };

  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${outfit.variable} ${jetbrains.variable} bg-dark-950 text-gray-100 font-sans min-h-screen flex flex-col antialiased`}>
        
        {/* 1. Moving JSON-LD safely inside the body prevents head context hydration crashes */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareApplicationSchema) }}
        />

        {/* 2. Next.js native Script handles loading asynchronously *after* hydration is complete */}
        {process.env.NEXT_PUBLIC_ADSENSE_CLIENT && (
          <Script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${process.env.NEXT_PUBLIC_ADSENSE_CLIENT}`}
            crossOrigin="anonymous"
            strategy="afterInteractive" // Loads safely right after the page is interactive
          />
        )}
        
        <nav className="border-b border-dark-800 bg-dark-900/80 backdrop-blur sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2 text-2xl font-bold text-white">
              <span className="text-brand-500">VinShift.</span>
            </div>
          </div>
        </nav>

        <div className="flex-grow">{children}</div>

        <footer className="bg-dark-950 border-t border-dark-800 py-12 text-center text-gray-500 text-sm">
          <div className="max-w-4xl mx-auto px-4">
            <p className="font-semibold text-gray-400 mb-2">Affiliate Marketing Disclosure</p>
            <p className="text-xs text-gray-600 leading-relaxed">
              VinShift is a participant in automotive affiliate program advertising networks designed to provide sites with a means to earn commission fees. When you purchase diagnostic history reports through our tracking pathways, our platform receives compensation from partner merchants.
            </p>
            <p className="mt-4">&copy; 2026 VinShift Global. All rights reserved.</p>
          </div>
        </footer>

      </body>
    </html>
  );
}
