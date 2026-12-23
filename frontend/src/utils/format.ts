export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return '—';
  if (bytes === 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;

  const units = ['KB', 'MB', 'GB', 'TB'];
  let value = bytes / 1024;
  let unitIndex = 0;

  while (value >= 1024 && unitIndex < units.length - 1) {
    value /= 1024;
    unitIndex += 1;
  }

  return `${value >= 100 ? value.toFixed(0) : value.toFixed(value >= 10 ? 1 : 2)} ${units[unitIndex]}`;
}

export function formatExactBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return '—';
  return `${bytes.toLocaleString()} bytes`;
}

export function truncateId(id: string, startChars = 8, endChars = 4): string {
  if (id.length <= startChars + endChars + 3) return id;
  return `${id.slice(0, startChars)}…${id.slice(-endChars)}`;
}

/**
 * Parses Content-Disposition headers produced by Spring's ContentDisposition.attachment()
 * including RFC 5987 filename* UTF-8 encoding.
 */
export function extractFilenameFromDisposition(
  headerValue: string | undefined,
  fallback: string,
): string {
  if (!headerValue) return fallback;

  const utf8Match = headerValue.match(/filename\*\s*=\s*UTF-8''([^;]+)/i);
  if (utf8Match?.[1]) {
    try {
      return decodeURIComponent(utf8Match[1].trim().replace(/^"|"$/g, ''));
    } catch {
      return utf8Match[1].trim().replace(/^"|"$/g, '');
    }
  }

  const standardMatch = headerValue.match(/filename\s*=\s*(?:"([^"]+)"|([^;]+))/i);
  const extracted = standardMatch?.[1] ?? standardMatch?.[2];
  return extracted ? extracted.trim() : fallback;
}
