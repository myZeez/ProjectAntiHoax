import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { VerdictBadge } from "@/components/result/VerdictBadge";

describe("VerdictBadge", () => {
  it.each([
    ["verified", "Terverifikasi"],
    ["false", "Tidak benar"],
    ["misleading", "Menyesatkan"],
    ["unverified", "Belum dapat diverifikasi"],
    ["insufficient_evidence", "Bukti belum cukup"],
  ] as const)("renders %s as %s with an accessible icon", (verdict, label) => {
    const { container } = render(<VerdictBadge verdict={verdict} />);
    expect(screen.getByText(label)).toBeInTheDocument();
    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
    expect(svg).toHaveAttribute("aria-hidden", "true");
  });

  it("falls back safely to Belum dapat diverifikasi for unknown or missing verdicts", () => {
    const { rerender } = render(<VerdictBadge verdict={null} />);
    expect(screen.getByText("Belum dapat diverifikasi")).toBeInTheDocument();

    rerender(<VerdictBadge verdict="unexpected_status" />);
    expect(screen.getByText("Belum dapat diverifikasi")).toBeInTheDocument();
  });
});
