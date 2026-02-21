"use client";

import { memo, useCallback } from "react";

interface ImagePreviewProps {
  originalUrl: string;
  resultUrl: string;
  fileName: string;
}

function ImagePreviewComponent({
  originalUrl,
  resultUrl,
  fileName,
}: ImagePreviewProps) {
  const handleDownload = useCallback(() => {
    const a = document.createElement("a");
    a.href = resultUrl;
    a.download = fileName.replace(/\.[^.]+$/, "-nobg.png") || "removed-bg.png";
    a.click();
  }, [resultUrl, fileName]);

  return (
    <section className="space-y-6" aria-label="Image preview">
      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-2">
          <p className="text-sm font-medium text-neutral-400">Original</p>
          <div className="overflow-hidden rounded-lg border border-neutral-800 bg-neutral-900">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={originalUrl}
              alt="Original image"
              className="w-full object-contain"
            />
          </div>
        </div>
        <div className="space-y-2">
          <p className="text-sm font-medium text-neutral-400">Transparent</p>
          <div className="overflow-hidden rounded-lg border border-neutral-800 bg-[repeating-conic-gradient(#171717_0%_25%,#0a0a0a_0%_50%)] bg-[length:16px_16px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={resultUrl}
              alt="Background removed"
              className="w-full object-contain"
            />
          </div>
        </div>
      </div>
      <button
        onClick={handleDownload}
        className="rounded-md border border-neutral-700 bg-neutral-800 px-6 py-2.5 text-sm font-medium text-neutral-100 hover:bg-neutral-700 hover:text-white"
      >
        Download PNG
      </button>
    </section>
  );
}

export const ImagePreview = memo(ImagePreviewComponent);
