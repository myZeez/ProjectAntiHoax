import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { UploadZone } from "@/components/upload/UploadZone";
import * as analysesApi from "@/features/analyses/api/analyses.api";

const PNG_HEADER = new Uint8Array([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d,
]);

function renderUploadZone() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={["/analyze"]}>
        <Routes>
          <Route path="/analyze" element={<UploadZone />} />
          <Route
            path="/analysis/:id"
            element={<div data-testid="analysis-route">Analysis Page</div>}
          />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe("UploadZone", () => {
  const createObjectUrlSpy = vi.fn(() => "blob:mock-preview-1");
  const revokeObjectUrlSpy = vi.fn();

  beforeEach(() => {
    createObjectUrlSpy.mockClear();
    revokeObjectUrlSpy.mockClear();
    URL.createObjectURL = createObjectUrlSpy;
    URL.revokeObjectURL = revokeObjectUrlSpy;
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("shows preview for a valid PNG, does not auto-submit, and revokes URL on remove", async () => {
    const createSpy = vi.spyOn(analysesApi, "createAnalysis");
    const user = userEvent.setup();
    renderUploadZone();

    const input = document.querySelector(
      'input[type="file"]',
    ) as HTMLInputElement;
    const validFile = new File([PNG_HEADER], "berita.png", {
      type: "image/png",
    });

    await user.upload(input, validFile);

    await waitFor(() => {
      expect(screen.getByText("berita.png")).toBeInTheDocument();
    });
    expect(createObjectUrlSpy).toHaveBeenCalledTimes(1);
    expect(createSpy).not.toHaveBeenCalled();

    await user.click(screen.getByRole("button", { name: /hapus/i }));

    expect(screen.queryByText("berita.png")).not.toBeInTheDocument();
    expect(revokeObjectUrlSpy).toHaveBeenCalledWith("blob:mock-preview-1");
  });

  it("rejects an invalid file and renders an accessible error alert", async () => {
    renderUploadZone();

    const input = document.querySelector(
      'input[type="file"]',
    ) as HTMLInputElement;
    const fakeFile = new File(["plain text"], "fake.png", {
      type: "image/png",
    });

    fireEvent.change(input, { target: { files: [fakeFile] } });

    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent(/tidak dikenali sebagai gambar/i);
  });

  it("submits selected file to API and navigates to /analysis/:id", async () => {
    const createSpy = vi
      .spyOn(analysesApi, "createAnalysis")
      .mockResolvedValue({ id: "analysis_999", status: "queued" });

    const user = userEvent.setup();
    renderUploadZone();

    const input = document.querySelector(
      'input[type="file"]',
    ) as HTMLInputElement;
    const validFile = new File([PNG_HEADER], "cek.png", { type: "image/png" });

    await user.upload(input, validFile);
    await screen.findByText("cek.png");

    await user.click(
      screen.getByRole("button", { name: /periksa informasi/i }),
    );

    await waitFor(() => {
      expect(createSpy).toHaveBeenCalledWith({
        image: validFile,
        language: "id",
      });
      expect(screen.getByTestId("analysis-route")).toBeInTheDocument();
    });
  });
});
