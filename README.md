# CekBukti — AI Hoax Verification Website (Frontend)

Website frontend untuk membantu pengguna memeriksa klaim informasi dari **screenshot atau foto** dengan menampilkan kesimpulan (*verdict*), klaim yang diperiksa, alasan analisis, serta sumber referensi yang dapat dibuka langsung.

> **Prinsip utama:** *Evidence first*, *transparent uncertainty* (jujur menampilkan status *"Belum dapat diverifikasi"* atau *"Bukti belum cukup"*), aksesibel, responsif, dan sadar privasi.

---

## Pratinjau Antarmuka

### Halaman Beranda & Hero Interaktif
![Pratinjau Hero CekBukti](docs/screenshots/hero-preview.jpg)

### Panel Unggah & Validasi Gambar
![Pratinjau Panel Unggah CekBukti](docs/screenshots/upload-panel-preview.png)

---

## Fitur Utama

- **Hero Editorial & Simulasi Arus Informasi:** Menggambarkan arus klaim yang beredar di internet dengan animasi *Open Peeps* (CC0), tombol **Jeda / Putar animasi** (WCAG 2.2.2), serta dukungan `prefers-reduced-motion`.
- **Upload & Validasi Gambar:** Click-to-upload, *drag-and-drop*, dan tempel langsung (`Ctrl+V`) dengan validasi ukuran (maks. 10 MB), MIME type (`PNG, JPG, WebP`), pemeriksaan *magic bytes*, pratinjau lokal, serta opsi ganti/hapus.
- **Status Pemeriksaan Real-Time:** Polling otomatis (`queued → processing → completed/failed`) tanpa persentase palsu, dan berhenti otomatis pada status terminal.
- **Halaman Hasil Berbasis Bukti:** Menampilkan *verdict* (`Terverifikasi`, `Menyesatkan`, `Tidak benar`, `Belum dapat diverifikasi`, `Bukti belum cukup`) dengan kombinasi warna, ikon, dan teks, rincian klaim, analisis bukti, daftar sumber aman (`rel="noopener noreferrer"`), serta catatan keterbatasan.
- **Riwayat Pemeriksaan:** Daftar riwayat dengan pencarian, filter *verdict*, paginasi, isolasi sesi/akun, serta state loading, kosong, dan error yang lengkap.
- **Mode Simulasi (Mock API) & Siap Integrasi Laravel:** Berjalan langsung dengan mock API sementara, dan siap dihubungkan ke Laravel REST API melalui variabel environment.

---

## Tech Stack

| Kategori | Teknologi |
| --- | --- |
| Framework | React 19, TypeScript, Vite |
| Styling & UI | Tailwind CSS v4, shadcn/ui, `lucide-react`, Motion |
| Routing & State | React Router, TanStack Query, Zod |
| Testing & Lint | Vitest, Testing Library, Oxlint |

---

## Menjalankan Proyek Secara Lokal

```bash
# 1. Install dependencies
npm install

# 2. Jalankan development server (default: http://localhost:5173)
npm run dev
```

*(Di Windows PowerShell dengan pembatasan script `npm.ps1`, gunakan `npm.cmd install` dan `npm.cmd run dev`.)*

### Perintah Lainnya

```bash
npm test        # Menjalankan seluruh unit, component, dan integration tests
npm run lint    # Menjalankan static analysis dengan oxlint
npm run build   # Type-check TypeScript + production build (code-split)
npm run preview # Menjalankan preview hasil production build
```

---

## Konfigurasi Environment

Salin `.env.example` menjadi `.env`:

```env
# Base URL Laravel REST API (tanpa trailing slash)
VITE_API_BASE_URL=http://localhost:8000/api

# true = mode simulasi lokal (mock API), false = koneksi ke backend Laravel
VITE_USE_MOCK_API=true
```

---

## Dokumentasi Proyek

- [PROJECT.md](PROJECT.md) — Blueprint induk & roadmap frontend (Phase 1–5)
- [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md) — Design tokens, tipografi, dan panduan komponen dasar
- [docs/API_CONTRACT.md](docs/API_CONTRACT.md) — Proposal kontrak REST API frontend ↔ Laravel backend
