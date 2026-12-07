import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  History as HistoryIcon,
  Lock,
  RefreshCw,
  Search,
  Shield,
  UploadCloud,
  X,
} from "lucide-react";
import {
  HistoryList,
  HistoryListSkeleton,
} from "@/components/history/HistoryList";
import { Container } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useAnalysesHistory } from "@/features/analyses/hooks/useAnalysesHistory";
import type { Verdict } from "@/features/analyses/types/analysis.types";
import { useDocumentTitle } from "@/hooks/use-document-title";
import { env } from "@/lib/env";
import { cn } from "@/lib/utils";

type VerdictFilterOption = {
  value: Verdict | "all";
  label: string;
};

const VERDICT_FILTERS: readonly VerdictFilterOption[] = [
  { value: "all", label: "Semua" },
  { value: "verified", label: "Terverifikasi" },
  { value: "misleading", label: "Menyesatkan" },
  { value: "false", label: "Tidak benar" },
  { value: "unverified", label: "Belum dapat diverifikasi" },
  { value: "insufficient_evidence", label: "Bukti belum cukup" },
];

const PER_PAGE = 5;

export function HistoryPage() {
  useDocumentTitle("Riwayat Pemeriksaan");

  const [searchInput, setSearchInput] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [verdictFilter, setVerdictFilter] = useState<Verdict | "all">("all");
  const [page, setPage] = useState(1);

  const { data, error, isLoading, isFetching, refetch } = useAnalysesHistory({
    search: appliedSearch,
    verdict: verdictFilter,
    page,
    perPage: PER_PAGE,
  });

  const hasActiveFilter =
    appliedSearch.trim().length > 0 || verdictFilter !== "all";

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAppliedSearch(searchInput.trim());
    setPage(1);
  };

  const handleResetFilters = () => {
    setSearchInput("");
    setAppliedSearch("");
    setVerdictFilter("all");
    setPage(1);
  };

  const handleSelectVerdict = (value: Verdict | "all") => {
    setVerdictFilter(value);
    setPage(1);
  };

  const items = data?.items ?? [];
  const meta = data?.meta;

  return (
    <Section spacing="sm" className="pb-16 sm:pb-20">
      <Container size="default" className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="default">Riwayat</Badge>
              {env.useMockApi && (
                <Badge variant="info" className="text-[11px]">
                  Mode simulasi (mock API)
                </Badge>
              )}
            </div>
            <h1 className="font-editorial text-3xl font-normal tracking-tight text-foreground sm:text-5xl">
              Riwayat pemeriksaan
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Temukan kembali hasil pemeriksaan yang pernah Anda jalankan dan
              buka kembali tautan sumber referensinya.
            </p>
          </div>

          <Button asChild size="default" className="self-start sm:self-auto">
            <Link to="/analyze">
              <UploadCloud className="size-4" aria-hidden="true" />
              Periksa gambar baru
            </Link>
          </Button>
        </div>

        {/* Session / Privacy Isolation Notice */}
        <div className="flex items-start gap-2.5 rounded-xl border border-border bg-surface/80 px-4 py-3 text-xs leading-relaxed text-muted-foreground">
          <Shield
            className="mt-0.5 size-4 shrink-0 text-primary"
            aria-hidden="true"
          />
          <p>
            Riwayat hanya menampilkan pemeriksaan yang terhubung dengan sesi
            atau akun Anda sesuai otorisasi server. Gambar atau hasil milik
            pengguna lain tidak pernah ditampilkan.
          </p>
        </div>

        {/* Search & Verdict Filters */}
        <search aria-label="Cari dan saring riwayat pemeriksaan">
          <div className="space-y-4 rounded-xl border border-border bg-surface p-4 shadow-soft sm:p-5">
            <form
              method="get"
              onSubmit={handleSearchSubmit}
              className="flex flex-col gap-2.5 sm:flex-row sm:items-end"
            >
              <div className="flex-1 space-y-1.5">
                <label
                  htmlFor="history-search"
                  className="block text-xs font-medium text-foreground"
                >
                  Cari klaim, ringkasan, atau sumber
                </label>
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted"
                    aria-hidden="true"
                  />
                  <Input
                    id="history-search"
                    name="q"
                    type="search"
                    value={searchInput}
                    onChange={(event) => {
                      const next = event.target.value;
                      setSearchInput(next);
                      if (next.trim() === "" && appliedSearch !== "") {
                        setAppliedSearch("");
                        setPage(1);
                      }
                    }}
                    placeholder="Contoh: bantuan, tarif, atau bank"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    className="pl-10 pr-9"
                  />
                  {searchInput && (
                    <button
                      type="button"
                      aria-label="Hapus kata kunci pencarian"
                      onClick={() => {
                        setSearchInput("");
                        setAppliedSearch("");
                        setPage(1);
                      }}
                      className="absolute top-1/2 right-2 inline-flex size-7 -translate-y-1/2 items-center justify-center rounded-sm text-muted hover:bg-secondary hover:text-foreground"
                    >
                      <X className="size-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>

              <Button type="submit" variant="secondary" className="sm:shrink-0">
                Cari
              </Button>
            </form>

            <div className="space-y-2">
              <p className="text-xs font-medium text-muted-foreground">
                Saring berdasarkan verdict
              </p>
              <div
                role="group"
                aria-label="Filter verdict"
                className="flex flex-wrap gap-2"
              >
                {VERDICT_FILTERS.map((option) => {
                  const active = verdictFilter === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handleSelectVerdict(option.value)}
                      className={cn(
                        "inline-flex min-h-9 cursor-pointer items-center rounded-full border px-3.5 py-1 text-xs font-medium transition-colors",
                        active
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-background text-muted-foreground hover:border-border-strong hover:text-foreground",
                      )}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </search>

        {/* Loading State */}
        {isLoading && <HistoryListSkeleton count={3} />}

        {/* 401 / 403 Access State */}
        {!isLoading && (error?.status === 401 || error?.status === 403) && (
          <Card className="border-warning-border">
            <CardHeader className="space-y-3">
              <Badge variant="warning" className="w-fit">
                <Lock aria-hidden="true" />
                Sesi diperlukan
              </Badge>
              <CardTitle className="text-2xl">
                Riwayat tidak dapat diakses pada sesi ini
              </CardTitle>
              <CardDescription className="text-base">
                {error.message ||
                  "Sesi Anda mungkin telah berakhir atau belum terautentikasi. Mulai pemeriksaan baru atau masuk sesuai kebijakan backend."}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild>
                <Link to="/analyze">Mulai pemeriksaan baru</Link>
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Generic / Network Error State */}
        {!isLoading &&
          error &&
          error.status !== 401 &&
          error.status !== 403 && (
            <Card className="border-danger-border">
              <CardHeader className="space-y-3">
                <Badge variant="danger" className="w-fit">
                  <AlertTriangle aria-hidden="true" />
                  Gagal memuat riwayat
                </Badge>
                <CardTitle className="text-2xl">
                  Terjadi kendala saat mengambil riwayat
                </CardTitle>
                <CardDescription className="text-base">
                  {error.message}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-3">
                <Button
                  type="button"
                  disabled={isFetching}
                  onClick={() => {
                    void refetch();
                  }}
                >
                  <RefreshCw
                    className={
                      isFetching
                        ? "size-4 motion-safe:animate-spin"
                        : "size-4"
                    }
                    aria-hidden="true"
                  />
                  Coba muat ulang
                </Button>
                <Button asChild variant="secondary">
                  <Link to="/analyze">Periksa gambar baru</Link>
                </Button>
              </CardContent>
            </Card>
          )}

        {/* Empty State (No items & no active filter) */}
        {!isLoading && !error && items.length === 0 && !hasActiveFilter && (
          <Card className="text-center">
            <CardHeader className="items-center space-y-3 py-10">
              <span className="grid size-12 place-items-center rounded-xl bg-primary-soft text-primary">
                <HistoryIcon className="size-6" aria-hidden="true" />
              </span>
              <CardTitle className="text-2xl">
                Belum ada riwayat pemeriksaan
              </CardTitle>
              <CardDescription className="max-w-md text-base">
                Unggah screenshot atau foto informasi pertama Anda untuk melihat
                klaim, alasan, dan sumber referensinya.
              </CardDescription>
              <div className="pt-2">
                <Button asChild size="lg">
                  <Link to="/analyze">Mulai pemeriksaan pertama</Link>
                </Button>
              </div>
            </CardHeader>
          </Card>
        )}

        {/* Filtered Empty State */}
        {!isLoading && !error && items.length === 0 && hasActiveFilter && (
          <Card className="text-center">
            <CardHeader className="items-center space-y-3 py-10">
              <CardTitle className="text-2xl">
                Tidak ada riwayat yang cocok
              </CardTitle>
              <CardDescription className="max-w-md text-base">
                Coba ubah kata kunci pencarian atau pilih filter verdict lain.
              </CardDescription>
              <div className="pt-2">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={handleResetFilters}
                >
                  Reset pencarian &amp; filter
                </Button>
              </div>
            </CardHeader>
          </Card>
        )}

        {/* Populated History List + Pagination */}
        {!isLoading && !error && items.length > 0 && (
          <div className="space-y-5">
            <div
              role="status"
              aria-live="polite"
              className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground"
            >
              <span>
                Menampilkan{" "}
                <strong className="font-medium text-foreground">
                  {items.length}
                </strong>{" "}
                dari{" "}
                <strong className="font-medium text-foreground">
                  {meta?.total ?? items.length}
                </strong>{" "}
                pemeriksaan
                {hasActiveFilter ? " (tersaring)" : ""}
              </span>
              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="cursor-pointer font-medium text-primary underline-offset-4 hover:underline"
                >
                  Reset filter
                </button>
              )}
            </div>

            <HistoryList items={items} />

            {meta && meta.total_pages > 1 && (
              <nav
                aria-label="Navigasi halaman riwayat"
                className="flex items-center justify-between gap-3 border-t border-border pt-5"
              >
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  disabled={meta.page <= 1 || isFetching}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  <ChevronLeft className="size-4" aria-hidden="true" />
                  Sebelumnya
                </Button>

                <span className="text-xs text-muted-foreground">
                  Halaman{" "}
                  <strong className="font-medium text-foreground">
                    {meta.page}
                  </strong>{" "}
                  dari{" "}
                  <strong className="font-medium text-foreground">
                    {meta.total_pages}
                  </strong>
                </span>

                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  disabled={meta.page >= meta.total_pages || isFetching}
                  onClick={() =>
                    setPage((p) => Math.min(meta.total_pages, p + 1))
                  }
                >
                  Berikutnya
                  <ChevronRight className="size-4" aria-hidden="true" />
                </Button>
              </nav>
            )}
          </div>
        )}
      </Container>
    </Section>
  );
}
