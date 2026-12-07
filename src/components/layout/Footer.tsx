import { Link } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import zeproductionLogo from "../../../assets/zeproduction/LOGO Lengkap Hitam.png";
import { Container } from "@/components/layout/PageContainer";

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface/80 py-12">
      <Container className="space-y-8">
        <div className="grid gap-8 md:grid-cols-[1.5fr_1fr]">
          <div className="max-w-lg space-y-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-base font-semibold tracking-tight text-foreground"
            >
              <span className="grid size-7 place-items-center rounded-md bg-primary text-primary-foreground">
                <ShieldCheck className="size-4" aria-hidden="true" />
              </span>
              <span>CekBukti</span>
            </Link>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Bantu memeriksa klaim dari screenshot atau foto dengan
              menampilkan alasan dan sumber referensi yang dapat ditelusuri.
              Hasil analisis bersifat pendukung dan tidak menggantikan verifikasi
              langsung pada sumber resmi.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 text-sm sm:justify-self-end">
            <div className="space-y-2.5">
              <h2 className="text-xs font-semibold tracking-[0.1em] text-foreground uppercase">
                Navigasi
              </h2>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <Link to="/" className="transition-colors hover:text-foreground">
                    Beranda
                  </Link>
                </li>
                <li>
                  <Link
                    to="/analyze"
                    className="transition-colors hover:text-foreground"
                  >
                    Periksa informasi
                  </Link>
                </li>
                <li>
                  <Link
                    to="/history"
                    className="transition-colors hover:text-foreground"
                  >
                    Riwayat
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <h2 className="text-xs font-semibold tracking-[0.1em] text-foreground uppercase">
                Informasi
              </h2>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <Link
                    to="/about"
                    className="transition-colors hover:text-foreground"
                  >
                    Tentang
                  </Link>
                </li>
                <li>
                  <Link
                    to="/about#privasi"
                    className="transition-colors hover:text-foreground"
                  >
                    Privasi
                  </Link>
                </li>
                <li>
                  <Link
                    to="/about#kontak"
                    className="transition-colors hover:text-foreground"
                  >
                    Kontak
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-border pt-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <p>
              &copy; {CURRENT_YEAR} CekBukti. Verifikasi informasi berbasis
              bukti.
            </p>
            <p>
              Gambar diproses sementara untuk pemeriksaan dan tidak disimpan
              permanen di perangkat browser.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto">
            <span className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
              Didukung oleh
            </span>
            <span className="inline-flex justify-center items-center rounded-lg size-30">
              <img
                src={zeproductionLogo}
                alt="ZeProduction"
                width={758}
                height={166}
                loading="lazy"
                className="h-6 w-auto object-contain"
              />
            </span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
