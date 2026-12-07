import { Check, CircleDot } from "lucide-react";
import type { AnalysisStatus as StatusType } from "@/features/analyses/types/analysis.types";

export interface AnalysisStepsProps {
  status: Extract<StatusType, "queued" | "processing">;
  progressStage?: string | null;
}

/**
 * Displays honest progress information based strictly on API data.
 * Never fabricates percentage progress or claims unverified internal stages
 * when the backend only sends a generic `processing` status.
 */
export function AnalysisSteps({ status, progressStage }: AnalysisStepsProps) {
  const isQueued = status === "queued";

  return (
    <div className="rounded-xl border border-border bg-background/60 p-4 sm:p-5">
      <div className="flex items-start gap-3">
        <span
          className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-primary-soft text-primary"
          aria-hidden="true"
        >
          {isQueued ? (
            <CircleDot className="size-3.5" />
          ) : (
            <Check className="size-3.5" />
          )}
        </span>
        <div className="space-y-1">
          <p className="text-sm font-medium text-foreground">
            {isQueued
              ? "Status aktual: Dalam antrean (queued)"
              : "Status aktual: Sedang diproses (processing)"}
          </p>
          {progressStage ? (
            <p className="text-sm text-muted-foreground">
              Tahap dilaporkan server:{" "}
              <span className="font-medium text-foreground">
                {progressStage}
              </span>
            </p>
          ) : (
            <p className="text-sm text-muted-foreground">
              Server sedang memeriksa gambar dan menelusuri referensi yang
              relevan. Halaman ini akan diperbarui secara otomatis.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
