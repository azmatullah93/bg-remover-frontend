"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { UploadBox } from "@/components/UploadBox";
import { UploadNotice } from "@/components/UploadNotice";
import { ProcessingSkeleton } from "@/components/ProcessingSkeleton";
import { useImageTool } from "@/hooks/useImageTool";

const BLUR_MIN = 0;
const BLUR_MAX = 50;
const BLUR_DEFAULT = 15;

function getBaseName(fileName: string): string {
  return fileName.replace(/\.[^.]+$/, "") || "image";
}

export function BackgroundBlurTool() {
  const { status, error, result, isProcessing, process, reset, clearError } =
    useImageTool("blur");
  const [blurPx, setBlurPx] = useState(BLUR_DEFAULT);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const imagesRef = useRef<{ original: HTMLImageElement; mask: HTMLImageElement } | null>(null);

  const handleFileSelect = useCallback(
    (file: File) => process(file),
    [process]
  );

  const drawComposite = useCallback(
    (ctx: CanvasRenderingContext2D, w: number, h: number) => {
      const imgs = imagesRef.current;
      if (!imgs?.original.complete || !imgs?.mask.complete) return;

      ctx.clearRect(0, 0, w, h);

      ctx.filter = blurPx > 0 ? `blur(${blurPx}px)` : "none";
      ctx.drawImage(imgs.original, 0, 0, w, h);
      ctx.filter = "none";

      ctx.drawImage(imgs.mask, 0, 0, w, h);
    },
    [blurPx]
  );

  const renderRef = useRef<() => void>(() => {});
  renderRef.current = useCallback(() => {
    const canvas = canvasRef.current;
    const imgs = imagesRef.current;
    if (!canvas || !imgs) return;

    const w = imgs.original.naturalWidth;
    const h = imgs.original.naturalHeight;
    canvas.width = w;
    canvas.height = h;

    const ctx = canvas.getContext("2d", { willReadFrequently: false });
    if (!ctx) return;

    imgs.original.complete &&
      imgs.mask.complete &&
      drawComposite(ctx, w, h);
  }, [drawComposite]);

  useEffect(() => {
    if (!result) return;

    const original = new Image();
    const mask = new Image();
    original.crossOrigin = "anonymous";
    mask.crossOrigin = "anonymous";

    let loaded = 0;
    const check = () => {
      loaded++;
      if (loaded === 2) {
        imagesRef.current = { original, mask };
        renderRef.current();
      }
    };
    original.onload = check;
    mask.onload = check;
    original.onerror = check;
    mask.onerror = check;

    original.src = result.originalUrl;
    mask.src = result.resultUrl;

    return () => {
      imagesRef.current = null;
    };
  }, [result]);

  useEffect(() => {
    if (!result) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      renderRef.current();
    });
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [blurPx, result]);

  const handleDownload = useCallback(() => {
    const canvas = canvasRef.current;
    const imgs = imagesRef.current;
    if (!canvas || !imgs || !result) return;

    const w = imgs.original.naturalWidth;
    const h = imgs.original.naturalHeight;
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d", { willReadFrequently: false });
    if (!ctx) return;

    drawComposite(ctx, w, h);
    const url = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = url;
    a.download = `${getBaseName(result.fileName)}-blur-background.png`;
    a.click();
  }, [result, drawComposite]);

  if (status !== "success" || !result) {
    return (
      <section className="space-y-12" aria-label="Upload and process image">
        <div className="space-y-3">
          <UploadBox
            onFileSelect={handleFileSelect}
            isProcessing={isProcessing}
            error={error}
            onClearError={clearError}
          />
          <UploadNotice />
        </div>
        {isProcessing && <ProcessingSkeleton />}
      </section>
    );
  }

  return (
    <section className="space-y-12" aria-label="Background blur">
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-2">
          <p className="text-sm font-medium text-neutral-400">Original</p>
          <div className="overflow-hidden rounded-lg border border-neutral-800 bg-neutral-900">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={result.originalUrl}
              alt="Original image"
              className="w-full object-contain"
            />
          </div>
        </div>
        <div className="space-y-4">
          <p className="text-sm font-medium text-neutral-400">Preview</p>
          <div className="overflow-hidden rounded-lg border border-neutral-800 bg-neutral-900">
            <canvas
              ref={canvasRef}
              className="max-h-[400px] w-full object-contain"
              style={{ maxWidth: "100%" }}
              aria-label="Blurred background preview"
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label
                htmlFor="blur-slider"
                className="text-sm font-medium text-neutral-400"
              >
                Blur strength
              </label>
              <span className="text-sm text-neutral-500">{blurPx}px</span>
            </div>
            <input
              id="blur-slider"
              type="range"
              min={BLUR_MIN}
              max={BLUR_MAX}
              value={blurPx}
              onChange={(e) => setBlurPx(Number(e.target.value))}
              className="w-full accent-neutral-500"
              aria-valuemin={BLUR_MIN}
              aria-valuemax={BLUR_MAX}
              aria-valuenow={blurPx}
              aria-label="Blur strength"
            />
          </div>

          <button
            onClick={handleDownload}
            className="rounded-md border border-neutral-700 bg-neutral-800 px-6 py-2.5 text-sm font-medium text-neutral-100 hover:bg-neutral-700 hover:text-white"
          >
            Download PNG
          </button>
        </div>
      </div>

      <button
        onClick={reset}
        className="text-sm text-neutral-500 hover:text-neutral-300"
      >
        Process another image
      </button>
    </section>
  );
}
