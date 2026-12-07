export const UPLOAD_CONSTRAINTS = {
  acceptedMimeTypes: ["image/png", "image/jpeg", "image/webp"] as const,
  acceptedExtensionsLabel: "PNG, JPG, WebP",
  acceptAttribute: "image/png,image/jpeg,image/webp",
  maxFileSizeBytes: 10 * 1024 * 1024, // 10 MB
  maxFileSizeLabel: "10 MB",
} as const;

export type AcceptedImageMimeType =
  (typeof UPLOAD_CONSTRAINTS.acceptedMimeTypes)[number];

export type FileValidationErrorCode =
  | "FILE_EMPTY"
  | "UNSUPPORTED_TYPE"
  | "FILE_TOO_LARGE"
  | "INVALID_SIGNATURE"
  | "READ_ERROR";

export interface FileValidationResult {
  valid: boolean;
  errorCode?: FileValidationErrorCode;
  errorMessage?: string;
  detectedMimeType?: AcceptedImageMimeType;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  const mb = kb / 1024;
  return `${mb.toFixed(2)} MB`;
}

/**
 * Checks leading magic bytes so validation does not rely solely on file extensions.
 * Note: Backend must still re-validate file contents and run security scanning.
 */
function detectMimeFromMagicBytes(
  bytes: Uint8Array,
): AcceptedImageMimeType | null {
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    bytes.length >= 8 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  ) {
    return "image/png";
  }

  // JPEG: FF D8 FF
  if (
    bytes.length >= 3 &&
    bytes[0] === 0xff &&
    bytes[1] === 0xd8 &&
    bytes[2] === 0xff
  ) {
    return "image/jpeg";
  }

  // WebP: RIFF....WEBP
  if (
    bytes.length >= 12 &&
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return "image/webp";
  }

  return null;
}

/**
 * Validates an uploaded image file for UX feedback before sending to the API.
 */
export async function validateUploadFile(
  file: File,
): Promise<FileValidationResult> {
  if (file.size <= 0) {
    return {
      valid: false,
      errorCode: "FILE_EMPTY",
      errorMessage:
        "Berkas gambar kosong atau rusak. Pilih screenshot atau foto yang lain.",
    };
  }

  if (file.size > UPLOAD_CONSTRAINTS.maxFileSizeBytes) {
    return {
      valid: false,
      errorCode: "FILE_TOO_LARGE",
      errorMessage: `Ukuran berkas (${formatFileSize(file.size)}) melebihi batas maksimal ${UPLOAD_CONSTRAINTS.maxFileSizeLabel}. Kompres atau pilih gambar yang lebih kecil.`,
    };
  }

  const allowedTypes: readonly string[] = UPLOAD_CONSTRAINTS.acceptedMimeTypes;
  if (file.type && !allowedTypes.includes(file.type)) {
    return {
      valid: false,
      errorCode: "UNSUPPORTED_TYPE",
      errorMessage: `Format berkas tidak didukung. Gunakan gambar berformat ${UPLOAD_CONSTRAINTS.acceptedExtensionsLabel}.`,
    };
  }

  try {
    const headerBuffer = await file.slice(0, 12).arrayBuffer();
    const headerBytes = new Uint8Array(headerBuffer);
    const detectedMime = detectMimeFromMagicBytes(headerBytes);

    if (!detectedMime) {
      return {
        valid: false,
        errorCode: "INVALID_SIGNATURE",
        errorMessage: `Isi berkas tidak dikenali sebagai gambar ${UPLOAD_CONSTRAINTS.acceptedExtensionsLabel} yang valid. Pastikan berkas bukan dokumen lain yang diubah ekstensinya.`,
      };
    }

    return {
      valid: true,
      detectedMimeType: detectedMime,
    };
  } catch {
    return {
      valid: false,
      errorCode: "READ_ERROR",
      errorMessage:
        "Berkas tidak dapat dibaca oleh browser. Coba pilih ulang gambar dari perangkat Anda.",
    };
  }
}
