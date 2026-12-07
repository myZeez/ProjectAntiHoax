import { describe, expect, it } from "vitest";
import {
  formatFileSize,
  UPLOAD_CONSTRAINTS,
  validateUploadFile,
} from "@/features/analyses/schemas/upload.schema";

const PNG_HEADER = new Uint8Array([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d,
]);
const JPEG_HEADER = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10]);
const WEBP_HEADER = new Uint8Array([
  0x52, 0x49, 0x46, 0x46, 0x24, 0x00, 0x00, 0x00, 0x57, 0x45, 0x42, 0x50,
]);

describe("upload.schema", () => {
  it("formats file sizes cleanly", () => {
    expect(formatFileSize(512)).toBe("512 B");
    expect(formatFileSize(2048)).toBe("2.0 KB");
    expect(formatFileSize(2.5 * 1024 * 1024)).toBe("2.50 MB");
  });

  it("accepts valid PNG, JPEG, and WebP files with matching magic bytes", async () => {
    const pngFile = new File([PNG_HEADER], "screenshot.png", {
      type: "image/png",
    });
    const jpgFile = new File([JPEG_HEADER], "photo.jpg", {
      type: "image/jpeg",
    });
    const webpFile = new File([WEBP_HEADER], "capture.webp", {
      type: "image/webp",
    });

    await expect(validateUploadFile(pngFile)).resolves.toEqual({
      valid: true,
      detectedMimeType: "image/png",
    });
    await expect(validateUploadFile(jpgFile)).resolves.toEqual({
      valid: true,
      detectedMimeType: "image/jpeg",
    });
    await expect(validateUploadFile(webpFile)).resolves.toEqual({
      valid: true,
      detectedMimeType: "image/webp",
    });
  });

  it("rejects empty files", async () => {
    const emptyFile = new File([], "empty.png", { type: "image/png" });
    const result = await validateUploadFile(emptyFile);
    expect(result.valid).toBe(false);
    expect(result.errorCode).toBe("FILE_EMPTY");
  });

  it("rejects files larger than the max size limit", async () => {
    const oversized = new File([PNG_HEADER], "huge.png", {
      type: "image/png",
    });
    Object.defineProperty(oversized, "size", {
      value: UPLOAD_CONSTRAINTS.maxFileSizeBytes + 1,
    });

    const result = await validateUploadFile(oversized);
    expect(result.valid).toBe(false);
    expect(result.errorCode).toBe("FILE_TOO_LARGE");
  });

  it("rejects unsupported MIME types", async () => {
    const pdfFile = new File(["%PDF-1.4"], "doc.pdf", {
      type: "application/pdf",
    });
    const result = await validateUploadFile(pdfFile);
    expect(result.valid).toBe(false);
    expect(result.errorCode).toBe("UNSUPPORTED_TYPE");
  });

  it("rejects spoofed extension files whose magic bytes are not a valid image", async () => {
    const spoofed = new File(["<script>alert(1)</script>"], "fake.png", {
      type: "image/png",
    });
    const result = await validateUploadFile(spoofed);
    expect(result.valid).toBe(false);
    expect(result.errorCode).toBe("INVALID_SIGNATURE");
  });
});
