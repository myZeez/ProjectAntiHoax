import { Container } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { Badge } from "@/components/ui/badge";
import { UploadZone } from "@/components/upload/UploadZone";
import { useDocumentTitle } from "@/hooks/use-document-title";

export function AnalysisPage() {
  useDocumentTitle("Periksa Informasi");

  return (
    <Section spacing="md">
      <Container size="narrow" className="space-y-6">
        <div className="space-y-3">
          <Badge variant="default">Pemeriksaan baru</Badge>
          <h1
            id="analyze-upload-heading"
            className="font-editorial text-3xl font-normal tracking-tight text-foreground sm:text-5xl"
          >
            Unggah gambar untuk diperiksa
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
            Pilih screenshot atau foto yang memuat klaim informasi. Setelah Anda
            menekan tombol pemeriksaan, sistem akan menampilkan status proses
            dan sumber referensi yang ditemukan.
          </p>
        </div>

        <UploadZone headingId="analyze-upload-heading" />
      </Container>
    </Section>
  );
}
