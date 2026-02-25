"use client";

import { useCallback, useRef, useState } from "react";
import type { ProcessingType } from "@/lib/tools";
import { processImage } from "@/lib/api/processImage";
import { getErrorMessage } from "@/lib/errors";
import { validateImageFile } from "@/lib/validation/fileValidation";

export interface ImageToolResult {
  originalUrl: string;
  resultUrl: string;
  fileName: string;
}

export type ImageToolStatus = "idle" | "processing" | "success" | "error";

const MAX_RETRIES = 2;
const RETRY_DELAY_MS = 1000;

async function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function useImageTool(processingType: ProcessingType) {
  const [status, setStatus] = useState<ImageToolStatus>("idle");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ImageToolResult | null>(null);
  const urlsRef = useRef<{ original: string; result: string } | null>(null);

  const revokeUrls = useCallback(() => {
    if (urlsRef.current) {
      URL.revokeObjectURL(urlsRef.current.original);
      URL.revokeObjectURL(urlsRef.current.result);
      urlsRef.current = null;
    }
  }, []);

  const process = useCallback(
    async (file: File): Promise<void> => {
      setError(null);

      try {
        validateImageFile(file);
      } catch (e) {
        setError(getErrorMessage(e));
        setStatus("error");
        return;
      }

      setStatus("processing");

      let lastError: string | null = null;

      for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
        try {
          revokeUrls();
          const originalUrl = URL.createObjectURL(file);
          const resultUrl = await processImage(file, processingType);
          urlsRef.current = { original: originalUrl, result: resultUrl };

          setResult({ originalUrl, resultUrl, fileName: file.name });
          setStatus("success");
          setError(null);
          return;
        } catch (e) {
          lastError = getErrorMessage(e);
          if (attempt < MAX_RETRIES) {
            await sleep(RETRY_DELAY_MS);
          }
        }
      }

      setError(lastError ?? "Something went wrong.");
      setStatus("error");
    },
    [processingType, revokeUrls]
  );

  const reset = useCallback(() => {
    revokeUrls();
    setResult(null);
    setError(null);
    setStatus("idle");
  }, [revokeUrls]);

  const clearError = useCallback(() => {
    setError(null);
    if (status === "error") setStatus("idle");
  }, [status]);

  return {
    status,
    error,
    result,
    isProcessing: status === "processing",
    process,
    reset,
    clearError,
  };
}
