import { ApiError, NetworkError } from "../errors";

const RATE_LIMIT_MESSAGE =
  "Too many requests. Please wait a moment and try again.";

export async function handleApiError(response: Response): Promise<never> {
  let message = "Failed to remove background";

  if (response.status === 429) {
    throw new ApiError(RATE_LIMIT_MESSAGE, 429);
  }

  try {
    const contentType = response.headers.get("content-type") ?? "";
    if (contentType.includes("application/json")) {
      const body = await response.json();
      if (body?.detail) {
        message =
          typeof body.detail === "string"
            ? body.detail
            : body.detail[0]?.msg ?? message;
      }
    }
  } catch {
    // ignore
  }

  if (response.status === 0) {
    throw new NetworkError("Could not reach the server. Please try again.");
  }

  throw new ApiError(message, response.status);
}
