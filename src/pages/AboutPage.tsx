import { Link } from "react-router-dom";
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
import { useDocumentTitle } from "@/hooks/use-document-title";

const STEPS = [
  {
    step: "01",
    title: "Ekstraksi teks & klaim",
    body: "Gambar yang diunggah diproses di backend untuk membaca teks dan mengidentifikasi klaim utama.",
  },
  {
    step: "02",
    title: "Pencarian sumber referensi",
    body: "Sistem menelusuri referensi relevan untuk menemukan bukti yang mendukung atau membantah klaim.",
  },
  {
    step: "03",
    title: "Ringkasan transparan",
    body: "Hasil menampilkan status verdict, alasan, keterbatasan analisis, serta tautan ke sumber asli.",
  },
] as const;

export function AboutPage() {
  useDocumentTitle("Cara Kerja & Transparansi");

  return (
    <Section spacing="md">
      <Container size="narrow" className="space-y-10">
        <div className="space-y-3">
          <Badge variant="default">Tentang &amp; Cara Kerja</Badge>
          <h1 className="font-editorial text-3xl font-normal tracking-tight text-foreground sm:text-5xl">
            Cara kerja pemeriksaan informasi
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground">
            CekBukti membantu pengguna memahami klaim yang beredar melalui
            bukti dan sumber rujukan. Sistem AI dapat keliru dan tidak
            menggantikan penilaian kritis terhadap sumber asli.
          </p>
        </div>

        <ol className="grid gap-4 sm:grid-cols-3">
          {STEPS.map((item) => (
            <li key={item.step}>
              <Card className="h-full shadow-soft">
                <CardHeader>
                  <span className="font-mono text-xs font-medium text-primary">
                    {item.step}
                  </span>
                  <CardTitle className="text-lg">{item.title}</CardTitle>
                  <CardDescription>{item.body}</CardDescription>
                </CardHeader>
              </Card>
            </li>
          ))}
        </ol>

        <Card id="privasi" className="scroll-mt-24 shadow-soft">
          <CardHeader>
            <CardTitle>Privasi &amp; penanganan gambar</CardTitle>
            <CardDescription>
              Bagaimana gambar Anda diperlakukan selama proses pemeriksaan.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-relaxed text-muted-foreground">
            <p>
              Gambar hanya dikirim setelah Anda menekan tombol{" "}
              <strong className="font-medium text-foreground">
                Periksa informasi
              </strong>
              . Pratinjau lokal dibuat sementara di memori browser dan segera
              dibersihkan saat gambar diganti atau dihapus.
            </p>
            <p>
              Jangan mengunggah dokumen identitas, data finansial, atau
              informasi pribadi sensitif. Kebijakan penyimpanan dan penghapusan
              data final di server mengikuti kesepakatan backend sebelum rilis
              produksi.
            </p>
          </CardContent>
        </Card>

        <Card id="kontak" className="scroll-mt-24 shadow-soft">
          <CardHeader>
            <CardTitle>Masukan &amp; kontak</CardTitle>
            <CardDescription>
              Saluran resmi pelaporan kekeliruan atau masukan akan dicantumkan
              bersama tim sebelum rilis publik.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <p className="text-sm text-muted-foreground">
              Ingin mencoba memeriksa gambar sekarang?
            </p>
            <Button asChild>
              <Link to="/analyze">Periksa informasi</Link>
            </Button>
          </CardContent>
        </Card>
      </Container>
    </Section>
  );
}
