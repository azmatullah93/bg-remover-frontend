"use client";

import { useCallback } from "react";
import type { ProcessingType } from "@/lib/tools";
import { defaultProcessingType } from "@/lib/tools";
import { UploadBox } from "@/components/UploadBox";
import { UploadNotice } from "@/components/UploadNotice";
import { ImagePreview } from "@/components/ImagePreview";
import { ProcessingSkeleton } from "@/components/ProcessingSkeleton";
import { useImageTool } from "@/hooks/useImageTool";

interface UploadToolProps {
  readonly processingType?: ProcessingType;
  readonly resetLabel?: string;
}

export function UploadTool({
  processingType = defaultProcessingType,
  resetLabel = "Remove another image",
}: UploadToolProps = {}) {
  const { status, error, result, isProcessing, process, reset, clearError } =
    useImageTool(processingType);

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
            {resetLabel}
          </button>
        </>
      )}
    </section>
  );
}
