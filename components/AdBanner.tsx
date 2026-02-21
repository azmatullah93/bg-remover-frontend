"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useConsent } from "@/hooks/useConsent";

const AdBannerInner = dynamic(
  () => import("./AdBannerInner").then((m) => m.AdBannerInner),
  {
    ssr: false,
    loading: () => (
      <div className="h-[90px] w-full max-w-[728px] animate-pulse rounded bg-neutral-800/50" />
    ),
  }
);

export function AdBanner() {
  const consent = useConsent();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted || consent !== "granted") return null;

  return (
    <aside className="flex justify-center py-4" aria-label="Advertisement">
      <AdBannerInner />
    </aside>
  );
}
