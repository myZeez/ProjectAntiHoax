const dateTimeFormatter = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

const dateOnlyFormatter = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

/**
 * Formats an ISO timestamp into a readable Indonesian date-time string.
 * Returns null if the input is missing or invalid.
 */
export function formatDateTime(isoString?: string | null): string | null {
  if (!isoString) return null;
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return null;
  return dateTimeFormatter.format(date);
}

/**
 * Formats an ISO date string into a concise Indonesian date string.
 * Returns null if the input is missing or invalid.
 */
export function formatDate(isoString?: string | null): string | null {
  if (!isoString) return null;
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return null;
  return dateOnlyFormatter.format(date);
}

/**
 * Validates that an external source URL uses a safe http/https scheme
 * (blocks javascript:, data:, vbscript:, etc.).
 */
export function getSafeExternalUrl(rawUrl?: string | null): string | null {
  if (!rawUrl) return null;
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Extracts a clean display domain from a safe URL (e.g. "kompas.com").
 */
export function getHostname(rawUrl?: string | null): string | null {
  const safe = getSafeExternalUrl(rawUrl);
  if (!safe) return null;
  try {
    return new URL(safe).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}
