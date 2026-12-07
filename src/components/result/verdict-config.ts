import type { VariantProps } from "class-variance-authority";
import type { badgeVariants } from "@/components/ui/badge-variants";
import type { Verdict } from "@/features/analyses/types/analysis.types";

export interface VerdictMeta {
  key: Verdict;
  label: string;
  headline: string;
  description: string;
  badgeVariant: NonNullable<VariantProps<typeof badgeVariants>["variant"]>;
  accentBorderClass: string;
  accentBgClass: string;
  isUncertain: boolean;
}

export const VERDICT_META: Record<Verdict, VerdictMeta> = {
  verified: {
    key: "verified",
    label: "Terverifikasi",
    headline: "Klaim didukung oleh sumber referensi",
    description:
      "Informasi utama pada gambar selaras dengan sumber rujukan yang ditemukan.",
    badgeVariant: "verified",
    accentBorderClass: "border-primary-line",
    accentBgClass: "bg-primary-soft/45",
    isUncertain: false,
  },
  false: {
    key: "false",
    label: "Tidak benar",
    headline: "Klaim bertentangan dengan bukti resmi",
    description:
      "Referensi yang ditemukan membantah klaim utama yang termuat pada gambar.",
    badgeVariant: "danger",
    accentBorderClass: "border-danger-border",
    accentBgClass: "bg-danger-soft/55",
    isUncertain: false,
  },
  misleading: {
    key: "misleading",
    label: "Menyesatkan",
    headline: "Klaim tidak utuh atau di luar konteks",
    description:
      "Sebagian elemen mungkin merujuk fakta nyata, namun konteks, waktu, atau kesimpulannya tidak tepat.",
    badgeVariant: "warning",
    accentBorderClass: "border-warning-border",
    accentBgClass: "bg-warning-soft/65",
    isUncertain: false,
  },
  unverified: {
    key: "unverified",
    label: "Belum dapat diverifikasi",
    headline: "Belum ada sumber memadai untuk memastikan klaim",
    description:
      "Penelusuran belum menemukan konfirmasi atau bantahan resmi yang cukup kuat atas klaim ini.",
    badgeVariant: "info",
    accentBorderClass: "border-info-border",
    accentBgClass: "bg-info-soft/55",
    isUncertain: true,
  },
  insufficient_evidence: {
    key: "insufficient_evidence",
    label: "Bukti belum cukup",
    headline: "Informasi pada gambar atau rujukan masih terbatas",
    description:
      "Data yang tersedia belum cukup lengkap untuk menarik kesimpulan verifikasi yang bertanggung jawab.",
    badgeVariant: "muted",
    accentBorderClass: "border-border-strong",
    accentBgClass: "bg-secondary/65",
    isUncertain: true,
  },
};

export function getVerdictMeta(verdict?: string | null): VerdictMeta {
  if (verdict && verdict in VERDICT_META) {
    return VERDICT_META[verdict as Verdict];
  }
  return VERDICT_META.unverified;
}
