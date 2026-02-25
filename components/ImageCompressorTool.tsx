"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { UploadBox } from "@/components/UploadBox";
import { UploadNotice } from "@/components/UploadNotice";
import { validateImageFile } from "@/lib/validation/fileValidation";
import { getErrorMessage } from "@/lib/errors";

const QUALITY_MIN = 10;
const QUALITY_MAX = 100;
const QUALITY_DEFAULT = 80;

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function getBaseName(fileName: string): string {
  return fileName.replace(/\.[^.]+$/, "") || "image";
}

export function ImageCompressorTool() {
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [originalUrl, setOriginalUrl] = useState<string | null>(null);
  const [compressedBlob, setCompressedBlob] = useState<Blob | null>(null);
  const [quality, setQuality] = useState(QUALITY_DEFAULT);
  const [error, setError] = useState<string | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const compress = useCallback(
    (img: HTMLImageElement, q: number): Promise<Blob> =>
      new Promise((resolve, reject) => {
        const canvas = document.createElement("canvas");
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Canvas not available"));
          return;
        }
        ctx.drawImage(img, 0, 0);
        canvas.toBlob(
          (blob) => (blob ? resolve(blob) : reject(new Error("Compression failed"))),
          "image/jpeg",
          q / 100
        );
      }),
    []
  );

  useEffect(() => {
    if (!originalFile || !originalUrl) return;

    const img = new Image();
    img.onload = () => {
      compress(img, quality).then((blob) => setCompressedBlob(blob));
    };
    img.onerror = () => setError("Failed to load image");
    img.src = originalUrl;
    imgRef.current = img;

    return () => {
      imgRef.current = null;
    };
  }, [originalFile, originalUrl, quality, compress]);

  const handleFileSelect = useCallback((file: File) => {
    setError(null);
    setCompressedBlob(null);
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
    setQuality(QUALITY_DEFAULT);
  }, [originalUrl]);

  const handleClearError = useCallback(() => setError(null), []);

  const handleReset = useCallback(() => {
    if (originalUrl) URL.revokeObjectURL(originalUrl);
    setOriginalFile(null);
    setOriginalUrl(null);
    setCompressedBlob(null);
    setError(null);
    setQuality(QUALITY_DEFAULT);
  }, [originalUrl]);

  const compressedPreviewUrl = useMemo(() => {
    if (!compressedBlob) return null;
    return URL.createObjectURL(compressedBlob);
  }, [compressedBlob]);

  useEffect(
    () => () => {
      if (compressedPreviewUrl) URL.revokeObjectURL(compressedPreviewUrl);
    },
    [compressedPreviewUrl]
  );

  const handleDownload = useCallback(() => {
    if (!compressedBlob || !originalFile) return;
    const url = URL.createObjectURL(compressedBlob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${getBaseName(originalFile.name)}-compressed.jpg`;
    a.click();
    URL.revokeObjectURL(url);
  }, [compressedBlob, originalFile]);

  if (!originalFile || !originalUrl) {
    return (
      <section className="space-y-12" aria-label="Compress image">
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

  const originalSize = originalFile.size;
  const compressedSize = compressedBlob?.size ?? 0;
  const reduction =
    originalSize > 0 && compressedSize > 0
      ? Math.round(((originalSize - compressedSize) / originalSize) * 100)
      : 0;

  return (
    <section className="space-y-12" aria-label="Image compressor">
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-neutral-400">Original</p>
            <span className="text-xs text-neutral-500">
              {formatBytes(originalSize)}
            </span>
          </div>
          <div className="overflow-hidden rounded-lg border border-neutral-800 bg-neutral-900">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={originalUrl}
              alt="Original image"
              className="w-full object-contain"
              ref={imgRef}
            />
          </div>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-neutral-400">Compressed</p>
            <div className="flex items-center gap-3 text-xs">
              <span className="text-neutral-500">
                {formatBytes(compressedSize)}
              </span>
              {reduction > 0 && (
                <span className="text-green-500">−{reduction}%</span>
              )}
            </div>
          </div>
          <div className="overflow-hidden rounded-lg border border-neutral-800 bg-neutral-900">
            {compressedPreviewUrl ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={compressedPreviewUrl}
                alt="Compressed preview"
                className="w-full object-contain"
              />
            ) : (
              <div className="flex aspect-video items-center justify-center text-sm text-neutral-500">
                Compressing…
              </div>
            )}
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label
                htmlFor="quality-slider"
                className="text-sm font-medium text-neutral-400"
              >
                Quality
              </label>
              <span className="text-sm text-neutral-500">{quality}%</span>
            </div>
            <input
              id="quality-slider"
              type="range"
              min={QUALITY_MIN}
              max={QUALITY_MAX}
              value={quality}
              onChange={(e) => setQuality(Number(e.target.value))}
              className="w-full accent-neutral-500"
              aria-valuemin={QUALITY_MIN}
              aria-valuemax={QUALITY_MAX}
              aria-valuenow={quality}
              aria-label="Compression quality"
            />
          </div>

          <button
            onClick={handleDownload}
            disabled={!compressedBlob}
            className="rounded-md border border-neutral-700 bg-neutral-800 px-6 py-2.5 text-sm font-medium text-neutral-100 hover:bg-neutral-700 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            Download compressed
          </button>
        </div>
      </div>

      <button
        onClick={handleReset}
        className="text-sm text-neutral-500 hover:text-neutral-300"
      >
        Compress another image
      </button>
    </section>
  );
}
