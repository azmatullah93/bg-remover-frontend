import { getApiUrl } from "../api";
import { handleApiError } from "./errorHandler";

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

  const blob = await response.blob();
  return URL.createObjectURL(blob);
}
