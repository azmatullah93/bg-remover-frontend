"use client";

import { useEffect, useState } from "react";
import { getConsent, type ConsentStatus } from "@/lib/consent";

export function useConsent(): ConsentStatus {
  const [consent, setConsentState] = useState<ConsentStatus>(null);

  useEffect(() => {
    setConsentState(getConsent());

    const handler = () => setConsentState(getConsent());
    window.addEventListener("consent-update", handler);
    return () => window.removeEventListener("consent-update", handler);
  }, []);

  return consent;
}
