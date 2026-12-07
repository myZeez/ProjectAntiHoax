import { Link } from "react-router-dom";
import {
  BookOpenCheck,
  Eye,
  LockKeyhole,
  Scale,
  SearchCheck,
  UploadCloud,
} from "lucide-react";
import { VerificationCrowdHero } from "@/components/home/VerificationCrowdHero";
import { Container } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FadeIn } from "@/components/ui/motion-primitives";
import { UploadZone } from "@/components/upload/UploadZone";
import { useDocumentTitle } from "@/hooks/use-document-title";

const HOW_IT_WORKS_STEPS = [
  {
    number: "01",
    title: "Unggah",
    description:
      "Pilih atau seret screenshot berita, pesan berantai, maupun foto informasi yang ingin diperiksa.",
    icon: UploadCloud,
  },
  {
    number: "02",
    title: "Analisis",
    description:
      "Sistem mengekstrak teks, mengidentifikasi klaim utama, lalu menelusuri sumber referensi di internet.",
    icon: SearchCheck,
  },
  {
    number: "03",
    title: "Pahami bukti",
    description:
      "Baca ringkasan status pemeriksaan, alasan di baliknya, serta tautan sumber asli untuk verifikasi mandiri.",
    icon: BookOpenCheck,
  },
] as const;

const TRANSPARENCY_POINTS = [
  {
    title: "Bukti lebih utama dari sekadar label",
    description:
      "Hasil pemeriksaan selalu menampilkan klaim yang dinilai, penjelasan ringkas, dan referensi yang bisa dibuka langsung.",
    icon: Scale,
  },
  {
    title: "Jujur saat bukti belum cukup",
    description:
      "Jika informasi tidak dapat dipastikan, sistem akan menampilkan status Belum dapat diverifikasi atau Bukti belum cukup.",
    icon: Eye,
  },
  {
    title: "Batasan AI & privasi gambar",
    description:
      "Analisis AI dapat keliru dan bukan kebenaran mutlak. Hindari mengunggah data sensitif; gambar tidak disimpan di penyimpanan lokal browser.",
    icon: LockKeyhole,
  },
] as const;

export function HomePage() {
  useDocumentTitle("Periksa Informasinya, Pahami Faktanya");

  return (
    <>
      {/* Animated Editorial Crowd Hero (simulating information flow on the internet) */}
      <VerificationCrowdHero />

      {/* Primary Upload Panel Section */}
      <Section
        id="upload-panel"
        spacing="md"
        className="scroll-mt-24 border-b border-border/80 bg-surface/65"
      >
        <Container size="narrow" className="space-y-6">
          <FadeIn className="space-y-2 text-center">
            <Badge variant="default">Mulai pemeriksaan</Badge>
            <h2
              id="upload-panel-heading"
              className="font-editorial text-3xl font-normal tracking-tight text-foreground sm:text-4xl"
            >
              Unggah gambar yang ingin Anda periksa
            </h2>
            <p className="mx-auto max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Pilih screenshot berita, unggahan media sosial, atau foto pesan
              berantai untuk menelusuri klaim dan sumber aslinya.
            </p>
          </FadeIn>

          <FadeIn delay={0.08}>
            <UploadZone headingId="upload-panel-heading" />
          </FadeIn>
        </Container>
      </Section>

      {/* Cara Kerja (3 Langkah) */}
      <Section id="cara-kerja" spacing="md" className="scroll-mt-24">
        <Container className="space-y-10">
          <FadeIn className="max-w-2xl space-y-2.5">
            <Badge variant="default">Cara kerja</Badge>
            <h2 className="font-editorial text-3xl font-normal tracking-tight text-foreground sm:text-4xl">
              Tiga langkah sederhana menuju bukti yang jelas
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              Dirancang agar siapa pun dapat menelusuri kebenaran informasi
              tanpa proses yang rumit.
            </p>
          </FadeIn>

          <ol className="grid gap-5 md:grid-cols-3">
            {HOW_IT_WORKS_STEPS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <li key={item.number}>
                  <FadeIn delay={idx * 0.08} className="h-full">
                    <Card className="h-full shadow-soft transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-card">
                      <CardHeader className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="grid size-10 place-items-center rounded-lg bg-primary-soft text-primary">
                            <Icon className="size-5" aria-hidden="true" />
                          </span>
                          <span className="font-mono text-xs font-medium text-muted-foreground">
                            Langkah {item.number}
                          </span>
                        </div>
                        <div className="space-y-1.5">
                          <CardTitle>{item.title}</CardTitle>
                          <CardDescription>{item.description}</CardDescription>
                        </div>
                      </CardHeader>
                    </Card>
                  </FadeIn>
                </li>
              );
            })}
          </ol>
        </Container>
      </Section>

      {/* Transparansi & Batasan */}
      <Section spacing="md" tone="surface">
        <Container className="space-y-10">
          <FadeIn className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-2.5">
              <Badge variant="info">Transparansi &amp; batasan</Badge>
              <h2 className="font-editorial text-3xl font-normal tracking-tight text-foreground sm:text-4xl">
                Dirancang untuk membantu verifikasi, bukan mengklaim kebenaran
                mutlak
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground">
                Kami mengutamakan keterbukaan mengenai bagaimana hasil disusun
                dan kapan bukti masih terbatas.
              </p>
            </div>
            <Button asChild variant="outline" className="self-start md:self-auto">
              <Link to="/about">Baca penjelasan lengkap</Link>
            </Button>
          </FadeIn>

          <div className="grid gap-5 md:grid-cols-3">
            {TRANSPARENCY_POINTS.map((point, idx) => {
              const Icon = point.icon;
              return (
                <FadeIn key={point.title} delay={idx * 0.08} className="h-full">
                  <div className="h-full rounded-xl border border-border bg-background/60 p-6 transition-[border-color,background-color] duration-200 hover:border-border-strong hover:bg-background">
                    <span className="inline-flex size-9 items-center justify-center rounded-lg border border-border bg-surface text-primary">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <h3 className="font-editorial mt-4 text-xl font-medium text-foreground">
                      {point.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {point.description}
                    </p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </Container>
      </Section>
    </>
  );
}
