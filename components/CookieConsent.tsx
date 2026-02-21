"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { getConsent, setConsent, type ConsentStatus } from "@/lib/consent";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

function updateGtagConsent(granted: boolean) {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("consent", "update", {
      ad_storage: granted ? "granted" : "denied",
      ad_user_data: granted ? "granted" : "denied",
      ad_personalization: granted ? "granted" : "denied",
      analytics_storage: granted ? "granted" : "denied",
    });
  }
}

export function CookieConsent() {
  const [status, setStatus] = useState<ConsentStatus>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setStatus(getConsent());
  }, []);

  const handleAccept = useCallback(() => {
    setConsent("granted");
    setStatus("granted");
    updateGtagConsent(true);
    window.dispatchEvent(new CustomEvent("consent-update", { detail: "granted" }));
  }, []);

  const handleReject = useCallback(() => {
    setConsent("denied");
    setStatus("denied");
    updateGtagConsent(false);
    window.dispatchEvent(new CustomEvent("consent-update", { detail: "denied" }));
  }, []);

  if (!mounted || status !== null) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-neutral-800 bg-neutral-900/95 px-4 py-4 backdrop-blur sm:px-6"
      role="dialog"
      aria-label="Cookie consent"
    >
      <div className="mx-auto flex max-w-4xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-neutral-400">
          We use cookies and similar technologies for analytics and advertising.
          By continuing, you consent to this use.{" "}
          <Link href="/privacy-policy" className="underline hover:text-neutral-300">
            Learn more
          </Link>
        </p>
        <div className="flex shrink-0 gap-3">
          <button
            type="button"
            onClick={handleReject}
            className="rounded border border-neutral-700 px-4 py-2 text-sm text-neutral-400 hover:bg-neutral-800 hover:text-neutral-300"
          >
            Reject
          </button>
          <button
            type="button"
            onClick={handleAccept}
            className="rounded bg-neutral-700 px-4 py-2 text-sm text-neutral-100 hover:bg-neutral-600"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
