import type { Metadata } from "next";

const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
const title = "Rmbg — AI Background Removal";
const description =
  "Remove image backgrounds instantly with AI. Upload a photo, get a transparent PNG. Fast, free, no signup.";

export const siteMetadata: Metadata = {
  metadataBase: new URL(appUrl),
  title: {
    default: title,
    template: "%s | Rmbg",
  },
  description,
  keywords: ["background removal", "remove background", "transparent PNG", "AI", "image editor"],
  openGraph: {
    type: "website",
    url: appUrl,
    title,
    description,
    siteName: "Rmbg",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};
