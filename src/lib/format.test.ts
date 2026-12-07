import { describe, expect, it } from "vitest";
import {
  formatDate,
  formatDateTime,
  getHostname,
  getSafeExternalUrl,
} from "@/lib/format";

describe("format utilities", () => {
  it("formats valid ISO dates and returns null for invalid/empty dates", () => {
    expect(formatDate("2026-12-07")).toBeTruthy();
    expect(formatDateTime("2026-12-07T05:00:00Z")).toBeTruthy();
    expect(formatDate(null)).toBeNull();
    expect(formatDate("not-a-date")).toBeNull();
    expect(formatDateTime(undefined)).toBeNull();
  });

  it("allows only http and https external URLs", () => {
    expect(getSafeExternalUrl("https://cekfakta.com/artikel")).toBe(
      "https://cekfakta.com/artikel",
    );
    expect(getSafeExternalUrl("http://example.com")).toBe(
      "http://example.com/",
    );
    expect(getSafeExternalUrl("javascript:alert(1)")).toBeNull();
    expect(getSafeExternalUrl("data:text/html,<h1>x</h1>")).toBeNull();
    expect(getSafeExternalUrl("not a url")).toBeNull();
  });

  it("extracts hostname without www prefix", () => {
    expect(getHostname("https://www.komdigi.go.id/berita")).toBe(
      "komdigi.go.id",
    );
    expect(getHostname("javascript:void(0)")).toBeNull();
  });
});
