import type { ProcessingType } from "@/lib/tools";
import { removeBackground } from "./removeBackground";
import { ApiError } from "@/lib/errors";

/**
 * Process an image with the given processing type.
 * Routes to the appropriate API endpoint based on processingType.
 */
export async function processImage(
  file: File,
  processingType: ProcessingType
): Promise<string> {
  switch (processingType) {
    case "remove-background":
    case "change-background-color":
    case "blur":
    case "shadow":
    case "replace-background":
      return removeBackground(file);
    case "compress":
    case "upscale":
      throw new ApiError(
        `"${processingType}" is coming soon. Try the background remover for now.`,
        501
      );
    default: {
      const exhaustive: never = processingType;
      throw new ApiError(`Unknown processing type: ${exhaustive}`, 400);
    }
  }
}
