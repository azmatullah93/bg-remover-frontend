"use client";

import { useCallback, useState } from "react";
import { UploadBox } from "@/components/UploadBox";
import { UploadNotice } from "@/components/UploadNotice";
import { ProcessingSkeleton } from "@/components/ProcessingSkeleton";
import { useImageTool } from "@/hooks/useImageTool";

const PRESET_COLORS = [
  { name: "White", hex: "#ffffff" },
  { name: "Black", hex: "#000000" },
  { name: "Blue", hex: "#3b82f6" },
  { name: "Grey", hex: "#6b7280" },
] as const;

function getBaseName(fileName: string): string {
  return fileName.replace(/\.[^.]+$/, "") || "image";
}

export function BackgroundColorChangerTool() {
  const { status, error, result, isProcessing, process, reset, clearError } =
    useImageTool("change-background-color");
  const [color, setColor] = useState<string>(PRESET_COLORS[0].hex);

  const handleFileSelect = useCallback(
    (file: File) => process(file),
    [process]
  );

  const handleDownloadPng = useCallback(() => {
    if (!result) return;
    const a = document.createElement("a");
    a.href = result.resultUrl;
    a.download = `${getBaseName(result.fileName)}-transparent.png`;
    a.click();
  }, [result]);

  const handleDownloadJpg = useCallback(() => {
    if (!result) return;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.fillStyle = color;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
      const url = canvas.toDataURL("image/jpeg", 0.92);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${getBaseName(result.fileName)}-background.jpg`;
      a.click();
    };
    img.src = result.resultUrl;
  }, [result, color]);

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
    <section className="space-y-12" aria-label="Background color changer">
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
          <div
            className="overflow-hidden rounded-lg border border-neutral-800"
            style={{ backgroundColor: color }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={result.resultUrl}
              alt="With background color"
              className="w-full object-contain"
            />
          </div>

          <div className="space-y-3">
            <label className="block text-sm font-medium text-neutral-400">
              Background color
            </label>
            <div className="flex flex-wrap items-center gap-3">
              <input
                type="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="h-10 w-14 cursor-pointer rounded border border-neutral-700 bg-transparent p-0"
                aria-label="Pick color"
              />
              {PRESET_COLORS.map((preset) => (
                <button
                  key={preset.hex}
                  type="button"
                  onClick={() => setColor(preset.hex)}
                  className={`flex items-center gap-2 rounded-md border px-3 py-1.5 text-sm transition-colors hover:bg-neutral-800 ${
                    color === preset.hex
                      ? "border-neutral-400 bg-neutral-800 text-white"
                      : "border-neutral-700 text-neutral-400 hover:text-neutral-300"
                  }`}
                  title={preset.name}
                >
                  <span
                    className="h-4 w-4 rounded-full border border-neutral-600"
                    style={{ backgroundColor: preset.hex }}
                    aria-hidden
                  />
                  {preset.name}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={handleDownloadPng}
              className="rounded-md border border-neutral-700 bg-neutral-800 px-6 py-2.5 text-sm font-medium text-neutral-100 hover:bg-neutral-700 hover:text-white"
            >
              Download PNG (transparent)
            </button>
            <button
              onClick={handleDownloadJpg}
              className="rounded-md border border-neutral-700 bg-neutral-800 px-6 py-2.5 text-sm font-medium text-neutral-100 hover:bg-neutral-700 hover:text-white"
            >
              Download JPG (with color)
            </button>
          </div>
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
