import { memo } from "react";

function ProcessingSkeletonComponent() {
  return (
    <div
      className="grid gap-8 md:grid-cols-2"
      aria-busy="true"
      aria-label="Processing"
    >
      <div className="space-y-2">
        <div className="h-4 w-20 animate-pulse rounded bg-neutral-800" />
        <div className="aspect-square animate-pulse rounded-lg bg-neutral-800/60" />
      </div>
      <div className="space-y-2">
        <div className="h-4 w-24 animate-pulse rounded bg-neutral-800" />
        <div className="aspect-square animate-pulse rounded-lg bg-neutral-800/60" />
      </div>
    </div>
  );
}

export const ProcessingSkeleton = memo(ProcessingSkeletonComponent);
