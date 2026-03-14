import { getApiUrl } from "../api";
import { handleApiError } from "./errorHandler";
import { ApiError } from "@/lib/errors";

export async function removeBackground(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("image", file);

  const response = await fetch(getApiUrl("api/remove-bg"), {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    await handleApiError(response);
  }

  let blob: Blob;
  try {
    blob = await response.blob();
  } catch {
    throw new ApiError("Failed to process response", response.status);
  }
  return URL.createObjectURL(blob);
}
