"use client";

import { useCallback } from "react";
import { UploadBox } from "@/components/UploadBox";
import { UploadNotice } from "@/components/UploadNotice";
import { ImagePreview } from "@/components/ImagePreview";
import { ProcessingSkeleton } from "@/components/ProcessingSkeleton";
import { useRemoveBackground } from "@/hooks/useRemoveBackground";

export function UploadTool() {
  const { status, error, result, isProcessing, process, reset, clearError } =
    useRemoveBackground();

  const handleFileSelect = useCallback(
    (file: File) => {
      process(file);
    },
    [process]
  );

  return (
    <section className="space-y-12" aria-label="Upload and process image">
      {status !== "success" || !result ? (
        <>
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
        </>
      ) : (
        <>
          <ImagePreview
            originalUrl={result.originalUrl}
            resultUrl={result.resultUrl}
            fileName={result.fileName}
          />
          <button
            onClick={reset}
            className="text-sm text-neutral-500 hover:text-neutral-300"
          >
            Remove another image
          </button>
        </>
      )}
    </section>
  );
}
