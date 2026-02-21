import { memo } from "react";

function LoaderComponent() {
  return (
    <div
      className="flex flex-col items-center justify-center gap-4 py-12"
      aria-busy="true"
      aria-label="Processing"
    >
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-neutral-700 border-t-neutral-300" />
      <p className="text-sm text-neutral-500">Removing background...</p>
    </div>
  );
}

export const Loader = memo(LoaderComponent);
