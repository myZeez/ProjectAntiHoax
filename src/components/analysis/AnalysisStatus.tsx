import { Link } from "react-router-dom";
import { AlertCircle, Clock, RefreshCw, UploadCloud } from "lucide-react";
import { AnalysisSteps } from "@/components/analysis/AnalysisSteps";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Analysis } from "@/features/analyses/types/analysis.types";
import { formatDateTime } from "@/lib/format";

export interface AnalysisStatusProps {
  analysis: Analysis;
  onRetryCheck?: () => void;
  isFetching?: boolean;
}

export function AnalysisStatus({
  analysis,
  onRetryCheck,
  isFetching = false,
}: AnalysisStatusProps) {
  const createdLabel = formatDateTime(analysis.created_at);
  const isFailed = analysis.status === "failed";

  if (isFailed) {
    return (
      <Card className="border-danger-border/80">
        <CardHeader className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge variant="danger">
              <AlertCircle aria-hidden="true" />
              Pemeriksaan gagal
            </Badge>
            <span className="font-mono text-xs text-muted-foreground">
              ID: {analysis.id}
            </span>
          </div>

          <div className="space-y-1.5">
            <CardTitle className="text-2xl sm:text-3xl">
              Gambar belum berhasil diperiksa
            </CardTitle>
            <CardDescription className="text-base">
              {analysis.error_message ||
                "Terjadi kendala saat memproses gambar Anda. Silakan unggah ulang gambar yang lebih jelas atau coba lagi beberapa saat."}
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="space-y-5">
          {analysis.image?.preview_url && (
            <div className="overflow-hidden rounded-lg border border-border bg-background/70 p-3">
              <img
                src={analysis.image.preview_url}
                alt="Thumbnail gambar yang gagal diperiksa"
                className="mx-auto max-h-48 rounded-sm object-contain"
              />
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <Button asChild>
              <Link to="/analyze">
                <UploadCloud className="size-4" aria-hidden="true" />
                Unggah gambar lain
              </Link>
            </Button>

            {analysis.retryable !== false && onRetryCheck && (
              <Button
                type="button"
                variant="secondary"
                disabled={isFetching}
                onClick={onRetryCheck}
              >
                <RefreshCw
                  className={isFetching ? "size-4 motion-safe:animate-spin" : "size-4"}
                  aria-hidden="true"
                />
                Periksa status lagi
              </Button>
            )}

            <Button asChild variant="ghost">
              <Link to="/history">Kembali ke riwayat</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  const activeStatus =
    analysis.status === "queued" ? "queued" : "processing";

  return (
    <Card>
      <CardHeader className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant="info">
            <Clock aria-hidden="true" />
            {activeStatus === "queued" ? "Dalam antrean" : "Sedang diproses"}
          </Badge>
          <span className="font-mono text-xs text-muted-foreground">
            ID: {analysis.id}
          </span>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <progress
            aria-label={
              activeStatus === "queued"
                ? "Pemeriksaan berada di antrean"
                : "Pemeriksaan sedang diproses"
            }
            className="loading-spinner"
          />

          <div className="space-y-1">
            <CardTitle className="text-2xl sm:text-3xl">
              {activeStatus === "queued"
                ? "Pemeriksaan Anda sedang menunggu antrean"
                : "Sedang memeriksa informasi pada gambar"}
            </CardTitle>
            <CardDescription>
              Durasi pemeriksaan dapat bervariasi tergantung panjang teks dan
              pencarian referensi. Anda tidak perlu memuat ulang halaman ini.
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-5">
        <div role="status" aria-live="polite">
          <AnalysisSteps
            status={activeStatus}
            progressStage={analysis.progress_stage}
          />
        </div>

        {analysis.image?.preview_url && (
          <div className="space-y-2">
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Gambar yang sedang diperiksa
            </p>
            <div className="overflow-hidden rounded-lg border border-border bg-background/70 p-3">
              <img
                src={analysis.image.preview_url}
                alt="Thumbnail gambar yang sedang diperiksa"
                className="mx-auto max-h-56 rounded-sm object-contain"
              />
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-xs text-muted-foreground">
          <span>
            {createdLabel
              ? `Dimulai pada ${createdLabel}`
              : "Pembaruan status otomatis aktif"}
          </span>
          <Link
            to="/analyze"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Periksa gambar lain
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
