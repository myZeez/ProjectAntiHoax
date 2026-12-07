import { BookOpen, Calendar, ExternalLink, Globe } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { AnalysisSource } from "@/features/analyses/types/analysis.types";
import { formatDate, getHostname, getSafeExternalUrl } from "@/lib/format";

export interface SourceListProps {
  sources: AnalysisSource[];
}

export function SourceList({ sources }: SourceListProps) {
  return (
    <Card className="shadow-soft">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-2xl">
          <BookOpen className="size-5 text-primary" aria-hidden="true" />
          Sumber referensi
        </CardTitle>
        <CardDescription>
          Buka tautan sumber asli untuk meninjau konteks dan kebenaran
          informasi secara langsung.
        </CardDescription>
      </CardHeader>

      <CardContent>
        {sources.length === 0 ? (
          <div className="rounded-xl border border-border bg-background/70 p-4 text-sm leading-relaxed text-muted-foreground">
            Belum ada sumber referensi eksternal yang ditemukan atau dilampirkan
            untuk pemeriksaan ini.
          </div>
        ) : (
          <ul className="space-y-3.5">
            {sources.map((source) => {
              const safeUrl = getSafeExternalUrl(source.url);
              const host = getHostname(source.url);
              const publishedLabel = formatDate(source.published_at);

              return (
                <li
                  key={source.id}
                  className="rounded-xl border border-border bg-background/60 p-4 transition-colors hover:border-border-strong sm:p-5"
                >
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                      <Globe className="size-3.5 text-primary" aria-hidden="true" />
                      {source.publisher || host || "Sumber referensi"}
                    </span>
                    {publishedLabel && (
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="size-3" aria-hidden="true" />
                        {publishedLabel}
                      </span>
                    )}
                    {host && source.publisher && (
                      <span className="font-mono text-[11px]">{host}</span>
                    )}
                  </div>

                  <h4 className="font-editorial mt-2 text-lg leading-snug font-medium text-foreground">
                    {safeUrl ? (
                      <a
                        href={safeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-baseline gap-1.5 underline-offset-4 hover:text-primary hover:underline"
                      >
                        <span>{source.title}</span>
                        <ExternalLink
                          className="inline size-3.5 shrink-0 translate-y-0.5 text-muted-foreground"
                          aria-hidden="true"
                        />
                        <span className="sr-only"> (buka di tab baru)</span>
                      </a>
                    ) : (
                      source.title
                    )}
                  </h4>

                  {source.relevance_note && (
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {source.relevance_note}
                    </p>
                  )}

                  {safeUrl && (
                    <div className="mt-3">
                      <a
                        href={safeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-primary underline-offset-4 hover:underline"
                      >
                        Buka sumber asli
                        <ExternalLink className="size-3" aria-hidden="true" />
                        <span className="sr-only">
                          : {source.title} (buka di tab baru)
                        </span>
                      </a>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
