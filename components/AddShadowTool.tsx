"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { UploadBox } from "@/components/UploadBox";
import { UploadNotice } from "@/components/UploadNotice";
import { ProcessingSkeleton } from "@/components/ProcessingSkeleton";
import { useImageTool } from "@/hooks/useImageTool";

const INTENSITY_MIN = 0;
const INTENSITY_MAX = 100;
const INTENSITY_DEFAULT = 60;

const BLUR_MIN = 0;
const BLUR_MAX = 40;
const BLUR_DEFAULT = 12;

const OFFSET_MIN = -30;
const OFFSET_MAX = 50;
const OFFSET_DEFAULT = 15;

const BG_COLOR = "#ffffff";

function getBaseName(fileName: string): string {
  return fileName.replace(/\.[^.]+$/, "") || "image";
}

export function AddShadowTool() {
  const { status, error, result, isProcessing, process, reset, clearError } =
    useImageTool("shadow");
  const [intensity, setIntensity] = useState(INTENSITY_DEFAULT);
  const [blur, setBlur] = useState(BLUR_DEFAULT);
  const [offset, setOffset] = useState(OFFSET_DEFAULT);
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
      if (!imgs?.mask.complete) return;

      const pad = blur + Math.max(Math.abs(offset), 20);
      const cw = w + pad * 2;
      const ch = h + pad * 2;

      ctx.clearRect(0, 0, cw, ch);
      ctx.fillStyle = BG_COLOR;
      ctx.fillRect(0, 0, cw, ch);

      ctx.shadowColor = `rgba(0,0,0,${intensity / 100})`;
      ctx.shadowBlur = blur;
      ctx.shadowOffsetX = offset * 0.7;
      ctx.shadowOffsetY = offset;

      ctx.drawImage(imgs.mask, pad, pad, w, h);

      ctx.shadowColor = "transparent";
      ctx.shadowBlur = 0;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 0;

      ctx.drawImage(imgs.mask, pad, pad, w, h);
    },
    [intensity, blur, offset]
  );

  const renderRef = useRef<() => void>(() => {});
  renderRef.current = useCallback(() => {
    const canvas = canvasRef.current;
    const imgs = imagesRef.current;
    if (!canvas || !imgs) return;

    const w = imgs.mask.naturalWidth;
    const h = imgs.mask.naturalHeight;
    const pad = blur + Math.max(Math.abs(offset), 20);
    canvas.width = w + pad * 2;
    canvas.height = h + pad * 2;

    const ctx = canvas.getContext("2d", { willReadFrequently: false });
    if (!ctx) return;

    imgs.mask.complete && drawComposite(ctx, w, h);
  }, [drawComposite, blur, offset]);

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
  }, [intensity, blur, offset, result]);

  const handleDownload = useCallback(() => {
    const canvas = canvasRef.current;
    const imgs = imagesRef.current;
    if (!canvas || !imgs || !result) return;

    const w = imgs.mask.naturalWidth;
    const h = imgs.mask.naturalHeight;
    const ctx = canvas.getContext("2d", { willReadFrequently: false });
    if (!ctx) return;

    drawComposite(ctx, w, h);
    const url = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = url;
    a.download = `${getBaseName(result.fileName)}-with-shadow.png`;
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
    <section className="space-y-12" aria-label="Add shadow to image">
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-2">
          <p className="text-sm font-medium text-neutral-400">Original</p>
          <div className="overflow-hidden rounded-lg border border-neutral-800 bg-[repeating-conic-gradient(#171717_0%_25%,#0a0a0a_0%_50%)] bg-[length:16px_16px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={result.resultUrl}
              alt="Original (transparent)"
              className="w-full object-contain"
            />
          </div>
        </div>
        <div className="space-y-4">
          <p className="text-sm font-medium text-neutral-400">Preview</p>
          <div className="overflow-hidden rounded-lg border border-neutral-800 bg-neutral-200">
            <canvas
              ref={canvasRef}
              className="max-h-[400px] w-full object-contain"
              style={{ maxWidth: "100%" }}
              aria-label="Preview with shadow"
            />
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="intensity-slider"
                  className="text-sm font-medium text-neutral-400"
                >
                  Intensity
                </label>
                <span className="text-sm text-neutral-500">{intensity}%</span>
              </div>
              <input
                id="intensity-slider"
                type="range"
                min={INTENSITY_MIN}
                max={INTENSITY_MAX}
                value={intensity}
                onChange={(e) => setIntensity(Number(e.target.value))}
                className="w-full accent-neutral-500"
                aria-label="Shadow intensity"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="blur-slider"
                  className="text-sm font-medium text-neutral-400"
                >
                  Blur
                </label>
                <span className="text-sm text-neutral-500">{blur}px</span>
              </div>
              <input
                id="blur-slider"
                type="range"
                min={BLUR_MIN}
                max={BLUR_MAX}
                value={blur}
                onChange={(e) => setBlur(Number(e.target.value))}
                className="w-full accent-neutral-500"
                aria-label="Shadow blur"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="offset-slider"
                  className="text-sm font-medium text-neutral-400"
                >
                  Offset
                </label>
                <span className="text-sm text-neutral-500">{offset}px</span>
              </div>
              <input
                id="offset-slider"
                type="range"
                min={OFFSET_MIN}
                max={OFFSET_MAX}
                value={offset}
                onChange={(e) => setOffset(Number(e.target.value))}
                className="w-full accent-neutral-500"
                aria-label="Shadow offset"
              />
            </div>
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
