import { Link } from "react-router-dom";
import { Container } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useDocumentTitle } from "@/hooks/use-document-title";

export function NotFoundPage() {
  useDocumentTitle("Halaman Tidak Ditemukan");

  return (
    <Section spacing="lg">
      <Container size="narrow" className="space-y-5 text-center">
        <div className="flex justify-center">
          <Badge variant="muted">404 · Tidak ditemukan</Badge>
        </div>
        <h1 className="font-editorial text-4xl font-normal tracking-tight text-foreground sm:text-5xl">
          Halaman yang Anda cari tidak tersedia.
        </h1>
        <p className="mx-auto max-w-md text-sm leading-relaxed text-muted-foreground">
          Tautan mungkin sudah berubah, dihapus, atau alamat yang dimasukkan
          tidak sesuai.
        </p>
        <div className="pt-2">
          <Button asChild>
            <Link to="/">Kembali ke beranda</Link>
          </Button>
        </div>
      </Container>
    </Section>
  );
}
