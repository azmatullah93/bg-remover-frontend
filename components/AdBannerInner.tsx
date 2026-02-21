"use client";

import Script from "next/script";
import { useCallback, useRef } from "react";

const ADSENSE_ID = process.env.NEXT_PUBLIC_ADSENSE_ID;
const AD_SLOT = process.env.NEXT_PUBLIC_ADSENSE_SLOT ?? "";

function pushAd() {
  try {
    (window as unknown as { adsbygoogle?: unknown[] }).adsbygoogle =
      (window as unknown as { adsbygoogle?: unknown[] }).adsbygoogle || [];
    (window as unknown as { adsbygoogle: unknown[] }).adsbygoogle.push({});
  } catch {
    // ignore
  }
}

export function AdBannerInner() {
  const pushed = useRef(false);
  const onScriptLoad = useCallback(() => {
    if (pushed.current) return;
    pushed.current = true;
    pushAd();
  }, []);

  if (!ADSENSE_ID) {
    return (
      <div className="flex h-[90px] w-full max-w-[728px] items-center justify-center rounded border border-dashed border-neutral-700 bg-neutral-900/30 text-xs text-neutral-600">
        Ad slot (configure NEXT_PUBLIC_ADSENSE_ID)
      </div>
    );
  }

  return (
    <>
      <Script
        src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_ID}`}
        strategy="lazyOnload"
        crossOrigin="anonymous"
        onLoad={onScriptLoad}
      />
      <ins
        className="adsbygoogle block"
        style={{ display: "block" }}
        data-ad-client={ADSENSE_ID}
        data-ad-slot={AD_SLOT}
        data-ad-format="horizontal"
        data-full-width-responsive="true"
      />
    </>
  );
}
