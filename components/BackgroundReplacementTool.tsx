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

const PRESETS = [
  { id: "office", label: "Office", type: "gradient" as const },
  { id: "beach", label: "Beach", type: "gradient" as const },
  { id: "studio", label: "Studio", type: "gradient" as const },
  { id: "abstract", label: "Abstract", type: "gradient" as const },
  { id: "custom", label: "Custom", type: "custom" as const },
] as const;

const SCALE_MIN = 50;
const SCALE_MAX = 150;
const SCALE_DEFAULT = 100;

const POSITION_MIN = -100;
const POSITION_MAX = 100;
const POSITION_DEFAULT = 0;

function getBaseName(fileName: string): string {
  return fileName.replace(/\.[^.]+$/, "") || "image";
}

function drawPresetBackground(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  presetId: string
) {
  const g = ctx.createLinearGradient(0, 0, w, h);
  switch (presetId) {
    case "office":
      g.addColorStop(0, "#e8e4df");
      g.addColorStop(0.5, "#d4cfc7");
      g.addColorStop(1, "#e8e4df");
      ctx.fillStyle = g;
      break;
    case "beach":
      g.addColorStop(0, "#87CEEB");
      g.addColorStop(0.6, "#87CEEB");
      g.addColorStop(0.8, "#DEB887");
      g.addColorStop(1, "#F4A460");
      ctx.fillStyle = g;
      break;
    case "studio":
      g.addColorStop(0, "#2d2d2d");
      g.addColorStop(0.5, "#4a4a4a");
      g.addColorStop(1, "#2d2d2d");
      ctx.fillStyle = g;
      break;
    case "abstract":
      g.addColorStop(0, "#667eea");
      g.addColorStop(0.5, "#764ba2");
      g.addColorStop(1, "#f093fb");
      ctx.fillStyle = g;
      break;
    default:
      ctx.fillStyle = "#e5e5e5";
  }
  ctx.fillRect(0, 0, w, h);
}

export function BackgroundReplacementTool() {
  const { status, error, result, isProcessing, process, reset, clearError } =
    useImageTool("replace-background");
  const [preset, setPreset] = useState<string>("office");
  const [customBgUrl, setCustomBgUrl] = useState<string | null>(null);
  const [customBgFile, setCustomBgFile] = useState<File | null>(null);
  const [scale, setScale] = useState(SCALE_DEFAULT);
  const [posX, setPosX] = useState(POSITION_DEFAULT);
  const [posY, setPosY] = useState(POSITION_DEFAULT);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const imagesRef = useRef<{
    foreground: HTMLImageElement;
    customBg?: HTMLImageElement;
  } | null>(null);

  const handleFileSelect = useCallback(
    (file: File) => process(file),
    [process]
  );

  const handleCustomBgSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) return;
    if (customBgUrl) URL.revokeObjectURL(customBgUrl);
    const url = URL.createObjectURL(file);
    setCustomBgUrl(url);
    setCustomBgFile(file);
    setPreset("custom");
  }, [customBgUrl]);

  const drawComposite = useCallback(() => {
    const canvas = canvasRef.current;
    const imgs = imagesRef.current;
    if (!canvas || !imgs?.foreground.complete) return;

    const fgW = imgs.foreground.naturalWidth;
    const fgH = imgs.foreground.naturalHeight;

    let bgW = fgW;
    let bgH = fgH;
    if (preset === "custom" && imgs.customBg?.complete) {
      bgW = imgs.customBg.naturalWidth;
      bgH = imgs.customBg.naturalHeight;
    }

    const cw = Math.max(fgW, bgW);
    const ch = Math.max(fgH, bgH);
    canvas.width = cw;
    canvas.height = ch;

    const ctx = canvas.getContext("2d", { willReadFrequently: false });
    if (!ctx) return;

    if (preset === "custom" && imgs.customBg?.complete) {
      ctx.drawImage(imgs.customBg, 0, 0, cw, ch);
    } else {
      drawPresetBackground(ctx, cw, ch, preset);
    }

    const scaleFactor = scale / 100;
    const drawW = fgW * scaleFactor;
    const drawH = fgH * scaleFactor;
    const centerX = (cw - drawW) / 2 + (posX * cw) / 200;
    const centerY = (ch - drawH) / 2 + (posY * ch) / 200;

    ctx.drawImage(imgs.foreground, centerX, centerY, drawW, drawH);
  }, [preset, scale, posX, posY]);

  const renderRef = useRef<() => void>(() => {});
  renderRef.current = drawComposite;

  useEffect(() => {
    if (!result) return;

    const foreground = new Image();
    foreground.crossOrigin = "anonymous";

    foreground.onload = () => {
      imagesRef.current = { foreground };
      renderRef.current();
    };
    foreground.src = result.resultUrl;

    return () => {
      imagesRef.current = null;
    };
  }, [result]);

  useEffect(() => {
    if (!result || preset !== "custom" || !customBgUrl) {
      renderRef.current();
      return;
    }

    const customBg = new Image();
    customBg.crossOrigin = "anonymous";
    customBg.onload = () => {
      const prev = imagesRef.current;
      if (prev) {
        imagesRef.current = { ...prev, customBg };
      }
      renderRef.current();
    };
    customBg.src = customBgUrl;

    return () => {
      const prev = imagesRef.current;
      if (prev?.customBg) {
        imagesRef.current = { foreground: prev.foreground };
      }
    };
  }, [result, customBgUrl, preset]);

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
  }, [preset, scale, posX, posY, result, customBgUrl]);

  const handleDownload = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !result) return;
    drawComposite();
    const url = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = url;
    a.download = `${getBaseName(result.fileName)}-replaced-bg.png`;
    a.click();
  }, [result, drawComposite]);

  useEffect(
    () => () => {
      if (customBgUrl) URL.revokeObjectURL(customBgUrl);
    },
    [customBgUrl]
  );

  const handleResetAll = useCallback(() => {
    if (customBgUrl) URL.revokeObjectURL(customBgUrl);
    setCustomBgUrl(null);
    setCustomBgFile(null);
    setPreset("office");
    setScale(SCALE_DEFAULT);
    setPosX(POSITION_DEFAULT);
    setPosY(POSITION_DEFAULT);
    reset();
  }, [customBgUrl, reset]);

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
    <section className="space-y-12" aria-label="Background replacement">
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-2">
          <p className="text-sm font-medium text-neutral-400">Original</p>
          <div className="overflow-hidden rounded-lg border border-neutral-800 bg-[repeating-conic-gradient(#171717_0%_25%,#0a0a0a_0%_50%)] bg-[length:16px_16px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={result.resultUrl}
              alt="Foreground (transparent)"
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
              aria-label="Composite preview"
            />
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-neutral-400">
                Background
              </label>
              <div className="mt-2 flex flex-wrap gap-2">
                {PRESETS.filter((p) => p.type === "gradient").map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPreset(p.id)}
                    className={`rounded-md border px-3 py-1.5 text-sm transition-colors ${
                      preset === p.id
                        ? "border-neutral-400 bg-neutral-800 text-white"
                        : "border-neutral-700 text-neutral-400 hover:text-neutral-300"
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
                <label className="cursor-pointer rounded-md border border-neutral-700 px-3 py-1.5 text-sm text-neutral-400 transition-colors hover:text-neutral-300">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleCustomBgSelect}
                    className="hidden"
                  />
                  Custom
                </label>
              </div>
              {preset === "custom" && customBgFile && (
                <p className="mt-1 text-xs text-neutral-500">
                  {customBgFile.name}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-neutral-400">
                  Scale
                </label>
                <span className="text-sm text-neutral-500">{scale}%</span>
              </div>
              <input
                type="range"
                min={SCALE_MIN}
                max={SCALE_MAX}
                value={scale}
                onChange={(e) => setScale(Number(e.target.value))}
                className="w-full accent-neutral-500"
                aria-label="Foreground scale"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-neutral-400">
                    Position X
                  </label>
                  <span className="text-sm text-neutral-500">{posX}</span>
                </div>
                <input
                  type="range"
                  min={POSITION_MIN}
                  max={POSITION_MAX}
                  value={posX}
                  onChange={(e) => setPosX(Number(e.target.value))}
                  className="w-full accent-neutral-500"
                  aria-label="Horizontal position"
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-neutral-400">
                    Position Y
                  </label>
                  <span className="text-sm text-neutral-500">{posY}</span>
                </div>
                <input
                  type="range"
                  min={POSITION_MIN}
                  max={POSITION_MAX}
                  value={posY}
                  onChange={(e) => setPosY(Number(e.target.value))}
                  className="w-full accent-neutral-500"
                  aria-label="Vertical position"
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
        </div>
      </div>

      <button
        onClick={handleResetAll}
        className="text-sm text-neutral-500 hover:text-neutral-300"
      >
        Process another image
      </button>
    </section>
  );
}
