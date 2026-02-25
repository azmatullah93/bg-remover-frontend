"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { UploadBox } from "@/components/UploadBox";
import { UploadNotice } from "@/components/UploadNotice";
import { ProcessingSkeleton } from "@/components/ProcessingSkeleton";
import { validateImageFile } from "@/lib/validation/fileValidation";
import { getErrorMessage } from "@/lib/errors";

const SCALE = 2;

function getBaseName(fileName: string): string {
  return fileName.replace(/\.[^.]+$/, "") || "image";
}

function upscaleImage(img: HTMLImageElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const run = () => {
      try {
        const w = img.naturalWidth;
        const h = img.naturalHeight;
        const canvas = document.createElement("canvas");
        canvas.width = w * SCALE;
        canvas.height = h * SCALE;
        const ctx = canvas.getContext("2d", { willReadFrequently: false });
        if (!ctx) {
          reject(new Error("Canvas not available"));
          return;
        }
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        canvas.toBlob(
          (blob) => (blob ? resolve(blob) : reject(new Error("Upscale failed"))),
          "image/png",
          1
        );
      } catch (e) {
        reject(e);
      }
    };
    requestAnimationFrame(() => {
      setTimeout(run, 0);
    });
  });
}

export function ImageUpscalerTool() {
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [originalUrl, setOriginalUrl] = useState<string | null>(null);
  const [upscaledBlob, setUpscaledBlob] = useState<Blob | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = useCallback((file: File) => {
    setError(null);
    setUpscaledBlob(null);
    try {
      validateImageFile(file);
    } catch (e) {
      setError(getErrorMessage(e));
      return;
    }
    if (originalUrl) URL.revokeObjectURL(originalUrl);
    const url = URL.createObjectURL(file);
    setOriginalUrl(url);
    setOriginalFile(file);
    setIsProcessing(true);
  }, [originalUrl]);

  useEffect(() => {
    if (!originalFile || !originalUrl || !isProcessing) return;

    const img = new Image();
    img.onload = () => {
      upscaleImage(img)
        .then((blob) => {
          setUpscaledBlob(blob);
          setIsProcessing(false);
        })
        .catch((e) => {
          setError(e instanceof Error ? e.message : "Upscale failed");
          setIsProcessing(false);
        });
    };
    img.onerror = () => {
      setError("Failed to load image");
      setIsProcessing(false);
    };
    img.src = originalUrl;

    return () => {
      img.src = "";
    };
  }, [originalFile, originalUrl, isProcessing]);

  const handleClearError = useCallback(() => setError(null), []);

  const handleReset = useCallback(() => {
    if (originalUrl) URL.revokeObjectURL(originalUrl);
    setOriginalFile(null);
    setOriginalUrl(null);
    setUpscaledBlob(null);
    setError(null);
    setIsProcessing(false);
  }, [originalUrl]);

  const upscaledPreviewUrl = useMemo(() => {
    if (!upscaledBlob) return null;
    return URL.createObjectURL(upscaledBlob);
  }, [upscaledBlob]);

  useEffect(
    () => () => {
      if (upscaledPreviewUrl) URL.revokeObjectURL(upscaledPreviewUrl);
    },
    [upscaledPreviewUrl]
  );

  const handleDownload = useCallback(() => {
    if (!upscaledBlob || !originalFile) return;
    const url = URL.createObjectURL(upscaledBlob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${getBaseName(originalFile.name)}-2x.png`;
    a.click();
    URL.revokeObjectURL(url);
  }, [upscaledBlob, originalFile]);

  if (!originalFile || !originalUrl) {
    return (
      <section className="space-y-12" aria-label="Upscale image">
        <div className="space-y-3">
          <UploadBox
            onFileSelect={handleFileSelect}
            isProcessing={false}
            error={error}
            onClearError={handleClearError}
          />
          <UploadNotice />
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-12" aria-label="Image upscaler">
      <div className="grid gap-8 lg:grid-cols-2">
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
        <div className="space-y-4">
          <p className="text-sm font-medium text-neutral-400">
            {SCALE}× upscaled
          </p>
          {isProcessing ? (
            <ProcessingSkeleton />
          ) : upscaledPreviewUrl ? (
            <div className="overflow-hidden rounded-lg border border-neutral-800 bg-neutral-900">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={upscaledPreviewUrl}
                alt="Upscaled preview"
                className="w-full object-contain"
              />
            </div>
          ) : error ? (
            <div className="rounded-lg border border-neutral-800 bg-neutral-900/50 p-6 text-center text-sm text-red-500">
              {error}
            </div>
          ) : null}

          {upscaledBlob && !isProcessing && (
            <button
              onClick={handleDownload}
              className="rounded-md border border-neutral-700 bg-neutral-800 px-6 py-2.5 text-sm font-medium text-neutral-100 hover:bg-neutral-700 hover:text-white"
            >
              Download {SCALE}×
            </button>
          )}
        </div>
      </div>

      <button
        onClick={handleReset}
        className="text-sm text-neutral-500 hover:text-neutral-300"
      >
        Upscale another image
      </button>
    </section>
  );
}
