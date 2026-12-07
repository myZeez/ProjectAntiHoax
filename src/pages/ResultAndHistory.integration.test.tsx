import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import * as analysesApi from "@/features/analyses/api/analyses.api";
import type { Analysis } from "@/features/analyses/types/analysis.types";
import { ApiClientError } from "@/lib/api-client";
import { HistoryPage } from "@/pages/HistoryPage";
import { ResultPage } from "@/pages/ResultPage";

function renderWithProviders(initialEntry: string) {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false, gcTime: 0 },
    },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={[initialEntry]}>
        <Routes>
          <Route path="/analysis/:id" element={<ResultPage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/analyze" element={<div>Analyze Route</div>} />
          <Route path="/" element={<div>Home Route</div>} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

const COMPLETED_SAMPLE: Analysis = {
  id: "analysis_ok",
  status: "completed",
  verdict: "misleading",
  summary: "Judul berita lama dipotong dari konteks aslinya.",
  explanation: "Rilis resmi menyebutkan program berlaku pada periode sebelumnya.",
  claims: [
    {
      id: "c1",
      text: "Bantuan dibuka minggu ini lewat link grup.",
      assessment: "Konteks tidak sesuai",
      explanation: "Tidak ada pendaftaran melalui link pihak ketiga.",
    },
  ],
  sources: [
    {
      id: "s1",
      title: "Klarifikasi Resmi",
      publisher: "Komdigi",
      url: "https://www.komdigi.go.id/",
      published_at: "2026-11-18",
      relevance_note: "Klarifikasi resmi instansi.",
    },
  ],
  created_at: "2026-12-07T05:00:00Z",
  completed_at: "2026-12-07T05:00:20Z",
};

describe("ResultPage and HistoryPage integration", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("polls while queued and stops polling once completed", async () => {
    const getSpy = vi
      .spyOn(analysesApi, "getAnalysis")
      .mockResolvedValueOnce({
        ...COMPLETED_SAMPLE,
        status: "queued",
        progress_stage: "Menunggu giliran",
        verdict: null,
      })
      .mockResolvedValue(COMPLETED_SAMPLE);

    renderWithProviders("/analysis/analysis_ok");

    expect(
      await screen.findByText(/Pemeriksaan Anda sedang menunggu antrean/i),
    ).toBeInTheDocument();

    // Wait for the 2s poll interval to transition to completed
    expect(
      await screen.findByText("Menyesatkan", {}, { timeout: 4000 }),
    ).toBeInTheDocument();
    expect(getSpy).toHaveBeenCalledTimes(2);
  });

  it("displays completed analysis claims, explanation, and sources", async () => {
    vi.spyOn(analysesApi, "getAnalysis").mockResolvedValue(COMPLETED_SAMPLE);

    renderWithProviders("/analysis/analysis_ok");

    expect(await screen.findByText("Menyesatkan")).toBeInTheDocument();
    expect(
      screen.getByText(/Judul berita lama dipotong dari konteks aslinya/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Bantuan dibuka minggu ini lewat link grup/i),
    ).toBeInTheDocument();
    expect(screen.getByText("Klarifikasi Resmi")).toBeInTheDocument();
  });

  it("handles 404 Not Found and 403 Forbidden cleanly on ResultPage", async () => {
    vi.spyOn(analysesApi, "getAnalysis").mockRejectedValueOnce(
      new ApiClientError("Tidak ditemukan", 404, "NOT_FOUND"),
    );

    renderWithProviders("/analysis/missing_1");
    expect(
      await screen.findByText(/Hasil pemeriksaan tidak ditemukan/i),
    ).toBeInTheDocument();

    vi.spyOn(analysesApi, "getAnalysis").mockRejectedValueOnce(
      new ApiClientError("Akses ditolak", 403, "FORBIDDEN"),
    );

    renderWithProviders("/analysis/private_1");
    expect(
      await screen.findByText(/Anda tidak memiliki akses ke hasil ini/i),
    ).toBeInTheDocument();
  });

  it("renders HistoryPage populated, empty, and error states", async () => {
    const listSpy = vi.spyOn(analysesApi, "listAnalyses").mockResolvedValue({
      items: [COMPLETED_SAMPLE],
      meta: { page: 1, per_page: 5, total: 1, total_pages: 1 },
    });

    const user = userEvent.setup();
    renderWithProviders("/history");

    expect(
      await screen.findByText(/Bantuan dibuka minggu ini lewat link grup/i),
    ).toBeInTheDocument();

    // Filter triggers a new API request with verdict param
    await user.click(screen.getByRole("button", { name: "Terverifikasi" }));
    await waitFor(() => {
      expect(listSpy).toHaveBeenCalledWith(
        expect.objectContaining({ verdict: "verified", page: 1 }),
      );
    });
  });

  it("renders HistoryPage empty state with primary CTA", async () => {
    vi.spyOn(analysesApi, "listAnalyses").mockResolvedValue({
      items: [],
      meta: { page: 1, per_page: 5, total: 0, total_pages: 1 },
    });

    renderWithProviders("/history");
    expect(
      await screen.findByText(/Belum ada riwayat pemeriksaan/i),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Mulai pemeriksaan pertama/i }),
    ).toHaveAttribute("href", "/analyze");
  });

  it("renders HistoryPage error state with retry button", async () => {
    vi.spyOn(analysesApi, "listAnalyses").mockRejectedValue(
      new ApiClientError("Server gangguan sementara.", 500, "HTTP_500"),
    );

    renderWithProviders("/history");
    expect(
      await screen.findByText(
        /Terjadi kendala saat mengambil riwayat/i,
        {},
        { timeout: 3000 },
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Coba muat ulang/i }),
    ).toBeInTheDocument();
  });
});
