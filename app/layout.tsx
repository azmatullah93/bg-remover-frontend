import type { Metadata } from "next";
import { siteMetadata } from "./metadata";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AdBanner } from "@/components/AdBanner";
import { CookieConsent } from "@/components/CookieConsent";
import { ConsentScript } from "@/components/ConsentScript";

const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Rmbg",
  description: "AI-powered background removal. Upload an image and get a transparent PNG.",
  url: appUrl,
  applicationCategory: "MultimediaApplication",
};

export const metadata: Metadata = siteMetadata;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <ConsentScript />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col bg-neutral-950 text-neutral-100 antialiased">
        <Navbar />
        <main className="flex-1">
          {children}
          <AdBanner />
        </main>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  );
}
