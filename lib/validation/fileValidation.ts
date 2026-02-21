import { ValidationError } from "../errors";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;
const MAX_SIZE_MB = Number(process.env.NEXT_PUBLIC_MAX_UPLOAD_MB ?? 8);
const MAX_SIZE_BYTES = MAX_SIZE_MB * 1024 * 1024;

export function validateImageFile(file: File): void {
  if (!ALLOWED_TYPES.includes(file.type as (typeof ALLOWED_TYPES)[number])) {
    throw new ValidationError("Invalid format. Use JPEG, PNG, or WebP.");
  }
  if (file.size > MAX_SIZE_BYTES) {
    throw new ValidationError(`File too large. Max ${MAX_SIZE_MB} MB.`);
  }
}

export const FILE_VALIDATION = {
  allowedTypes: ALLOWED_TYPES,
  maxSizeMb: MAX_SIZE_MB,
  maxSizeBytes: MAX_SIZE_BYTES,
} as const;
