import {
  CheckCircle2,
  FileText,
  HelpCircle,
  XCircle,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getVerdictMeta } from "@/components/result/verdict-config";
import type { Analysis } from "@/features/analyses/types/analysis.types";

export interface ExplanationSectionProps {
  analysis: Analysis;
}

export function ExplanationSection({ analysis }: ExplanationSectionProps) {
  const meta = getVerdictMeta(analysis.verdict);
  const supporting = analysis.supporting_evidence?.filter(Boolean) ?? [];
  const contradicting = analysis.contradicting_evidence?.filter(Boolean) ?? [];
  const hasEvidenceBreakdown = supporting.length > 0 || contradicting.length > 0;

  return (
    <Card className="shadow-soft">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-2xl">
          <FileText className="size-5 text-primary" aria-hidden="true" />
          Alasan &amp; analisis bukti
        </CardTitle>
        <CardDescription>
          Penjelasan bagaimana bukti dan sumber yang ditemukan berkaitan dengan
          klaim pada gambar.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {analysis.explanation ? (
          <p className="whitespace-pre-line text-sm leading-relaxed text-foreground sm:text-base">
            {analysis.explanation}
          </p>
        ) : (
          <p className="rounded-lg border border-border bg-background/70 px-4 py-3.5 text-sm text-muted-foreground">
            Penjelasan rinci belum tersedia untuk hasil pemeriksaan ini.
          </p>
        )}

        {meta.isUncertain && (
          <div className="flex items-start gap-3 rounded-xl border border-info-border bg-info-soft/55 p-4 text-sm leading-relaxed text-foreground">
            <HelpCircle
              className="mt-0.5 size-5 shrink-0 text-info"
              aria-hidden="true"
            />
            <div className="space-y-1">
              <p className="font-medium">
                Mengapa statusnya &ldquo;{meta.label}&rdquo;?
              </p>
              <p className="text-muted-foreground">
                Status ini bukan berarti klaim pasti benar maupun pasti salah.
                Artinya, bukti publik yang dapat diverifikasi saat ini belum
                cukup kuat atau gambar kurang lengkap. Sebaiknya periksa
                langsung saluran resmi lembaga terkait sebelum menyebarkan
                informasi.
              </p>
            </div>
          </div>
        )}

        {hasEvidenceBreakdown && (
          <div className="grid gap-4 md:grid-cols-2">
            {supporting.length > 0 && (
              <div className="rounded-xl border border-primary-line bg-primary-soft/35 p-4">
                <h4 className="flex items-center gap-2 text-sm font-semibold text-primary-hover">
                  <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
                  Bukti yang selaras
                </h4>
                <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-foreground">
                  {supporting.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {contradicting.length > 0 && (
              <div className="rounded-xl border border-danger-border bg-danger-soft/45 p-4">
                <h4 className="flex items-center gap-2 text-sm font-semibold text-danger">
                  <XCircle className="size-4 shrink-0" aria-hidden="true" />
                  Bukti yang bertentangan
                </h4>
                <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-foreground">
                  {contradicting.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
