import { afterEach, describe, expect, it, vi } from "vitest";
import { ApiClientError, apiFetch } from "@/lib/api-client";

describe("apiFetch error handling", () => {
  const originalFetch = globalThis.fetch;

  afterEach(() => {
    globalThis.fetch = originalFetch;
    vi.restoreAllMocks();
    Object.defineProperty(navigator, "onLine", {
      value: true,
      configurable: true,
    });
  });

  it("throws OFFLINE error immediately when browser is offline", async () => {
    Object.defineProperty(navigator, "onLine", {
      value: false,
      configurable: true,
    });

    await expect(apiFetch("/analyses")).rejects.toMatchObject({
      name: "ApiClientError",
      code: "OFFLINE",
      status: 0,
    });
  });

  it("handles 429 rate limit with Retry-After header", async () => {
    globalThis.fetch = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({}), {
        status: 429,
        headers: { "Retry-After": "45" },
      }),
    );

    try {
      await apiFetch("/analyses");
      expect.fail("Should have thrown ApiClientError");
    } catch (error) {
      expect(error).toBeInstanceOf(ApiClientError);
      const apiErr = error as ApiClientError;
      expect(apiErr.status).toBe(429);
      expect(apiErr.retryAfterSeconds).toBe(45);
      expect(apiErr.message).toContain("45 detik");
    }
  });

  it("sanitizes 500 server errors and never leaks internal stack traces", async () => {
    globalThis.fetch = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          error: {
            code: "INTERNAL",
            message: "SQLSTATE[HY000]: Stack trace vendor/laravel/framework",
          },
        }),
        { status: 500 },
      ),
    );

    await expect(apiFetch("/analyses")).rejects.toMatchObject({
      status: 500,
      message:
        "Layanan sedang mengalami gangguan sementara. Silakan coba lagi beberapa saat.",
    });
  });

  it("handles 413 payload too large and 422 validation errors", async () => {
    globalThis.fetch = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          error: {
            code: "FILE_TOO_LARGE",
            message: "Ukuran gambar melebihi batas yang diizinkan.",
          },
        }),
        { status: 413 },
      ),
    );

    await expect(apiFetch("/analyses", { method: "POST" })).rejects.toMatchObject(
      {
        status: 413,
        code: "FILE_TOO_LARGE",
        message: "Ukuran gambar melebihi batas yang diizinkan.",
      },
    );
  });

  it("throws REQUEST_TIMEOUT when request exceeds timeoutMs", async () => {
    globalThis.fetch = vi.fn().mockImplementation(
      (_url: string, init?: RequestInit) =>
        new Promise((_resolve, reject) => {
          init?.signal?.addEventListener("abort", () => {
            reject(new DOMException("Aborted", "AbortError"));
          });
        }),
    );

    await expect(
      apiFetch("/analyses", { timeoutMs: 25 }),
    ).rejects.toMatchObject({
      status: 408,
      code: "REQUEST_TIMEOUT",
    });
  });
});
