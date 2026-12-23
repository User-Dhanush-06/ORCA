import { env } from '../config/env';

export interface FileValidationResult {
  valid: boolean;
  error?: string;
}

/**
 * Lightweight client-side pre-validation for better UX.
 * The Spring Boot backend remains the authoritative validator.
 */
export function validateCsvFile(file: File): FileValidationResult {
  const lowerName = file.name.toLowerCase();
  const hasCsvExtension = env.allowedExtensions.some((ext) => lowerName.endsWith(ext));

  if (!hasCsvExtension) {
    return {
      valid: false,
      error: `"${file.name}" is not a CSV file. Please select a file ending in .csv.`,
    };
  }

  if (file.size === 0) {
    return {
      valid: false,
      error: `"${file.name}" is empty (0 bytes). Please upload a non-empty CSV file.`,
    };
  }

  if (file.size > env.maxUploadSizeBytes) {
    return {
      valid: false,
      error: `"${file.name}" exceeds the 50 MB upload limit enforced by the backend.`,
    };
  }

  return { valid: true };
}
