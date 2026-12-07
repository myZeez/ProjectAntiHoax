import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SourceList } from "@/components/result/SourceList";

describe("SourceList", () => {
  it("renders safe external links with noopener noreferrer and optional metadata", () => {
    render(
      <SourceList
        sources={[
          {
            id: "s1",
            title: "Klarifikasi Resmi Kementerian",
            publisher: "Komdigi",
            url: "https://www.komdigi.go.id/klarifikasi",
            published_at: "2026-11-18",
            relevance_note: "Membantah tautan pendaftaran palsu.",
          },
        ]}
      />,
    );

    expect(screen.getByText("Komdigi")).toBeInTheDocument();
    expect(
      screen.getByText("Membantah tautan pendaftaran palsu."),
    ).toBeInTheDocument();

    const links = screen.getAllByRole("link");
    expect(links.length).toBeGreaterThan(0);
    for (const link of links) {
      expect(link).toHaveAttribute(
        "href",
        "https://www.komdigi.go.id/klarifikasi",
      );
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
  });

  it("neutralizes unsafe javascript: URLs and still shows the title safely", () => {
    render(
      <SourceList
        sources={[
          {
            id: "s-bad",
            title: "Sumber Tidak Aman",
            url: "javascript:alert(1)",
          },
        ]}
      />,
    );

    expect(screen.getByText("Sumber Tidak Aman")).toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });

  it("renders an informative empty state when no sources are returned", () => {
    render(<SourceList sources={[]} />);
    expect(
      screen.getByText(/Belum ada sumber referensi eksternal/i),
    ).toBeInTheDocument();
  });
});
