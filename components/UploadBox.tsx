"use client";

import { memo, useCallback, useState } from "react";
import { FILE_VALIDATION } from "@/lib/validation/fileValidation";

interface UploadBoxProps {
  onFileSelect: (file: File) => void;
  isProcessing: boolean;
  error: string | null;
  onClearError: () => void;
}

function UploadBoxComponent({
  onFileSelect,
  isProcessing,
  error,
  onClearError,
}: UploadBoxProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) onFileSelect(file);
    },
    [onFileSelect]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) onFileSelect(file);
      e.target.value = "";
    },
    [onFileSelect]
  );

  const handleFocus = useCallback(() => {
    if (error) onClearError();
  }, [error, onClearError]);

  return (
    <div className="space-y-3">
      <label
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onFocus={handleFocus}
        className={`flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed px-8 py-16 transition-colors ${
          isDragging
            ? "border-neutral-500 bg-neutral-900/50"
            : "border-neutral-800 hover:border-neutral-700"
        } ${isProcessing ? "pointer-events-none opacity-70" : ""}`}
      >
        <input
          type="file"
          accept={FILE_VALIDATION.allowedTypes.join(",")}
          onChange={handleChange}
          disabled={isProcessing}
          className="hidden"
        />
        {isProcessing ? (
          <p className="text-sm text-neutral-500">Processing...</p>
        ) : (
          <>
            <p className="text-neutral-400">
              Drop an image here or click to upload
            </p>
            <p className="mt-1 text-xs text-neutral-600">
              JPEG, PNG, WebP — max {FILE_VALIDATION.maxSizeMb} MB
            </p>
          </>
        )}
      </label>
      {error && (
        <div className="flex flex-col gap-2" role="alert">
          <p className="text-sm text-red-500">{error}</p>
          <button
            type="button"
            onClick={onClearError}
            className="self-start text-sm text-neutral-400 underline hover:text-neutral-300"
          >
            Try again
          </button>
        </div>
      )}
    </div>
  );
}

export const UploadBox = memo(UploadBoxComponent);
