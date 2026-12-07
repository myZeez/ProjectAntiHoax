# PROJECT.md --- AI Hoax Verification Website (Frontend)

> **Dokumen induk / single source of truth untuk seluruh pekerjaan frontend.** Semua implementasi, perubahan scope, keputusan UI, dan integrasi frontend harus mengacu pada dokumen ini. Jika ada keputusan baru, perbarui dokumen ini agar tetap menjadi acuan tim.

> **Status:** Frontend project blueprint\
> **Scope:** Frontend only\
> **Audience:** Semua pengguna internet\
> **Product goal:** Membantu pengguna memeriksa klaim dari
> screenshot/foto dengan menampilkan kesimpulan, alasan, dan sumber
> referensi yang dapat dibuka.

------------------------------------------------------------------------

## 1. Project Overview

Website ini memungkinkan pengguna mengunggah screenshot atau foto yang
berisi informasi/berita. Sistem backend akan memproses gambar,
mengekstrak teks, mengidentifikasi klaim, mencari referensi di internet,
lalu mengembalikan hasil analisis.

Frontend bertanggung jawab atas pengalaman pengguna dari proses upload
sampai hasil dan riwayat pemeriksaan. Frontend **tidak** melakukan
scraping internet, memanggil GPT secara langsung, menyimpan API key AI,
atau menentukan verdict sendiri.

### Prinsip produk

1.  **Evidence first:** hasil harus memperlihatkan alasan dan sumber,
    bukan hanya label.
2.  **Transparent uncertainty:** tampilkan status "Belum dapat
    diverifikasi" jika bukti tidak cukup.
3.  **Accessible:** alur utama mudah dipahami pengguna non-teknis.
4.  **Privacy aware:** jelaskan bagaimana gambar dan riwayat diproses;
    jangan mengasumsikan gambar disimpan permanen.
5.  **Responsive:** pengalaman upload dan membaca hasil nyaman di ponsel
    maupun desktop.

### Istilah produk

Gunakan istilah "pemeriksaan" atau "verifikasi informasi" pada UI.
Hindari klaim bahwa sistem selalu dapat menentukan kebenaran secara
mutlak.

------------------------------------------------------------------------

## 2. Scope dan Batas Tanggung Jawab

### Termasuk frontend

-   Landing page dan navigasi.
-   Upload gambar, preview, validasi file.
-   Tampilan status/progress pemeriksaan berdasarkan status dari API.
-   Halaman hasil dan daftar sumber.
-   Riwayat pemeriksaan.
-   State loading, empty, error, retry, dan not-found.
-   Integrasi REST API backend.
-   Responsive layout, accessibility, dan frontend testing.

### Di luar cakupan frontend

-   OCR dan ekstraksi teks sebenarnya.
-   Scraping atau pencarian web.
-   Pemanggilan GPT-4.1 dan pengelolaan prompt.
-   Penilaian kredibilitas sumber dan penentuan verdict.
-   Database, queue, penyimpanan file, serta service Rust.
-   Autentikasi final dan kebijakan retensi data (ditentukan bersama
    backend).

------------------------------------------------------------------------

## 3. Technology Stack

### Rekomendasi frontend

  -----------------------------------------------------------------------
  Teknologi                           Kegunaan
  ----------------------------------- -----------------------------------
  React                               UI berbasis komponen

  TypeScript                          Kontrak tipe data dan mengurangi
                                      kesalahan integrasi

  Vite                                Development server dan build
                                      frontend

  Tailwind CSS                        Utility styling dan responsive
                                      design

  shadcn/ui                           Komponen dasar yang dapat
                                      dikustomisasi

  lucide-react                        Ikon

  React Router                        Routing jika frontend berdiri
                                      sebagai aplikasi terpisah

  TanStack Query                      Fetching, caching, refetch status
                                      analisis

  React Hook Form + Zod               Form dan validasi input jika
                                      diperlukan

  Motion                              Animasi transisi yang ringan dan
                                      terukur

  Vitest + Testing Library            Unit/component testing

  Playwright                          End-to-end testing
  -----------------------------------------------------------------------

**Arsitektur integrasi:** frontend React berdiri sebagai aplikasi
terpisah dan berkomunikasi dengan Laravel melalui REST API. Laravel
menjadi satu-satunya API yang diakses browser. Laravel mengatur
komunikasi ke service Rust, OCR, search provider, dan AI.

Jika tim memutuskan React berada di dalam Laravel melalui Inertia,
struktur halaman dan komponen tetap dapat digunakan, tetapi konfigurasi
routing/build perlu disesuaikan.

### Setup awal

``` bash
npm create vite@latest hoax-checker-frontend -- --template react-ts
cd hoax-checker-frontend
npm install
npm install react-router-dom @tanstack/react-query lucide-react
npm install react-hook-form zod @hookform/resolvers
npm install motion
npm install -D tailwindcss @tailwindcss/vite
```

Inisialisasi shadcn/ui mengikuti panduan CLI terbaru:

``` bash
npx shadcn@latest init
```

Pastikan alias `@/` dikonfigurasi pada TypeScript dan Vite. Gunakan
direktori `src/components/ui` untuk komponen dasar shadcn agar import
konsisten dan komponen reusable terkumpul di satu tempat.

------------------------------------------------------------------------

## 4. Design Direction

### Referensi visual

Screenshot website Reachable yang diberikan menjadi **referensi
visual**, bukan identitas/brand yang disalin.

Karakter visual yang harus menjadi acuan implementasi:

-   **Overall look:** editorial, minimalis, profesional, ringan, dan
    lapang; bukan dashboard AI yang padat atau penuh ornamen.
-   **Canvas:** putih/off-white dengan area bawah hero yang boleh
    menggunakan gradasi atau glow mint yang sangat lembut.
-   **Navbar:** logo/wordmark di kiri, navigasi ringkas di area tengah,
    dan aksi utama di kanan. Pada layar kecil, navigasi berubah menjadi
    menu mobile yang tetap mudah digunakan.
-   **Hero hierarchy:** eyebrow kecil uppercase dengan indikator titik,
    headline sangat besar menggunakan serif editorial, lalu deskripsi
    sans-serif yang lebih kecil dan mudah dibaca.
-   **Headline treatment:** gunakan kombinasi regular dan italic serif.
    Frasa penting boleh diberi warna hijau muted serta highlight/garis
    lembut berwarna mint. Terapkan seperlunya agar tidak mengganggu
    keterbacaan.
-   **CTA:** tombol utama hijau dengan teks kontras dan bentuk rounded;
    tombol sekunder berupa outline putih/abu-abu.
-   **Spacing:** whitespace luas, alignment rapi, dan lebar teks hero
    dibatasi agar nyaman dibaca.
-   **Surface treatment:** border tipis, shadow lembut, radius moderat,
    dan sedikit elemen dekoratif; hindari card berlebihan.
-   **Motion:** animasi dekoratif yang halus dan tidak menghambat
    interaksi. Hormati `prefers-reduced-motion`.

### Penerapan gaya pada produk verifikasi

-   Ganti konten Reachable dengan pesan seputar pemeriksaan informasi.
-   Hero dapat menampilkan headline seperti “Jangan biarkan informasi
    menyesatkan begitu saja.” dengan satu frasa italic beraksen hijau.
-   Area upload menjadi fokus aksi utama di bawah headline; desainnya
    harus tetap menyatu dengan gaya editorial, bukan terlihat seperti
    panel admin.
-   Untuk halaman hasil, pertahankan tipografi, warna, whitespace, dan
    garis tipis yang sama. Informasi bukti boleh lebih terstruktur,
    tetapi jangan membuat halaman terasa padat.
-   Hero mengadaptasi animasi kerumunan Open Peeps (CC0) dari `DESAIN.md`
    untuk mensimulasikan banyak pengguna dan arus informasi di internet:
    klaim viral muncul di atas kerumunan, beacon CekBukti memverifikasi
    sumber, lalu menampilkan verdict yang diperiksa. Wajib tetap
    menyertakan kontrol jeda/putar (WCAG 2.2.2) dan menghormati
    `prefers-reduced-motion`, tanpa menyalin brand, logo, atau copywriting
    outbound sales Reachable.

Screenshot Reachable adalah referensi gaya visual, bukan aset produk.
Jangan menyalin logo, nama, copywriting, ilustrasi berlisensi, atau
identitas brand tersebut. Gunakan wordmark, ikon, copy, dan aset orisinal
milik proyek.

### Design tokens awal

Nilai berikut merupakan baseline yang dapat disesuaikan saat
implementasi.

  Token               Nilai awal   Penggunaan
  ------------------- ------------ ------------------------
  `--background`      `#F7F8F5`    Latar utama
  `--surface`         `#FFFFFF`    Card dan panel
  `--foreground`      `#292D29`    Teks utama
  `--muted`           `#70766F`    Teks sekunder
  `--primary`         `#2E7D5B`    CTA dan aksen
  `--primary-hover`   `#256B4C`    Hover CTA
  `--primary-soft`    `#E7F1EB`    Surface aksen
  `--border`          `#E5E9E4`    Garis pembatas
  `--warning`         `#A97820`    Status perlu perhatian
  `--danger`          `#B54747`    Status klaim salah
  `--info`            `#426B91`    Informasi netral

### Typography

-   Display/headline: `Source Serif 4` atau serif sejenis.
-   Body/UI: `Inter` atau `Plus Jakarta Sans`.
-   Metadata opsional: font sans-serif yang sama; monospace hanya untuk
    ID teknis.

Gunakan maksimal dua keluarga font utama. Pastikan fallback font
tersedia.

### UI principles

-   Tombol utama harus terlihat jelas dan memiliki label aksi yang
    spesifik.
-   Jangan memakai warna sebagai satu-satunya pembeda verdict; sertakan
    teks dan ikon.
-   Animasi menghormati `prefers-reduced-motion`.
-   Hindari animasi berat, canvas crowd, atau efek yang memperlambat
    upload dan pembacaan hasil.
-   Pastikan kontras teks memenuhi WCAG AA sejauh memungkinkan.

------------------------------------------------------------------------

## 5. Sitemap dan Routes

  -----------------------------------------------------------------------
  Route                   Page                    Akses
  ----------------------- ----------------------- -----------------------
  `/`                     Home                    Publik

  `/analyze`              Upload/Analysis         Publik

  `/analysis/:id`         Analysis Result         Publik sesuai
                                                  token/akses yang
                                                  disepakati backend

  `/history`              History                 Guest/session atau
                                                  akun, sesuai keputusan
                                                  backend

  `/about`                About / How it works    Publik

  `*`                     Not Found               Publik
  -----------------------------------------------------------------------

Route dan akses riwayat perlu diselaraskan dengan kebijakan
guest/account backend. Jangan menganggap ID analisis yang mudah ditebak
cukup sebagai mekanisme privasi.

------------------------------------------------------------------------

## 6. User Flows

### Flow A --- Pemeriksaan baru

1.  Pengguna membuka Home.
2.  Pengguna memilih gambar atau drag-and-drop.
3.  Frontend memeriksa tipe dan ukuran file.
4.  Frontend menampilkan preview dan opsi ganti/hapus.
5.  Pengguna menekan tombol "Periksa informasi".
6.  Frontend mengirim `multipart/form-data` ke Laravel.
7.  API mengembalikan `analysis_id` dan status awal.
8.  Frontend membuka halaman analisis dan mengambil status secara
    berkala atau memakai mekanisme update yang disepakati.
9.  Ketika status `completed`, frontend membuka/menampilkan hasil.
10. Jika `failed`, tampilkan pesan aman dan tombol coba lagi bila
    backend mengizinkan.

### Flow B --- Membaca hasil

1.  Tampilkan verdict dan ringkasan.
2.  Tampilkan klaim yang diperiksa.
3.  Tampilkan penjelasan dan batasan hasil.
4.  Tampilkan sumber satu per satu: penerbit, judul, tanggal jika
    tersedia, ringkasan relevansi, dan tautan.
5.  Sediakan salin/bagikan URL hasil jika fitur tersebut didukung
    backend.

### Flow C --- Riwayat

1.  Pengguna membuka History.
2.  Frontend mengambil data riwayat dari API.
3.  Pengguna dapat mencari atau memfilter jika endpoint mendukungnya.
4.  Pengguna membuka item untuk melihat hasil.
5.  Empty state menjelaskan bahwa belum ada pemeriksaan dan menyediakan
    CTA untuk memulai.

------------------------------------------------------------------------

## 7. Page Specifications

### 7.1 Home

Urutan section:

1.  Navbar: logo/brand, Beranda, Cara kerja, Riwayat; CTA "Periksa
    informasi".
2.  Hero: eyebrow kecil, headline editorial, deskripsi singkat, CTA.
3.  Upload panel sebagai fokus utama.
4.  "Cara kerja" dalam tiga langkah: unggah, analisis, pahami bukti.
5.  Penjelasan batasan dan transparansi hasil.
6.  Footer: Tentang, Privasi, Kontak (tautan final ditentukan tim).

Contoh headline (copy sementara):

> Periksa informasinya. Pahami faktanya.

Subheadline:

> Unggah screenshot atau foto, lalu lihat klaim yang diperiksa,
> penjelasan, dan sumber referensi yang ditemukan.

### 7.2 Upload panel

States: - `empty` - `dragging` - `selected` - `validating` - `invalid` -
`uploading`

Persyaratan: - `<input type="file">` tetap dapat diakses melalui
keyboard. - Tampilkan format dan batas ukuran dari konfigurasi
API/proyek. - Validasi MIME type dan ukuran di frontend untuk UX;
backend tetap wajib memvalidasi ulang. - Preview menggunakan object URL
dan revoke URL saat file diganti/unmount. - Jangan mengirim file sebelum
pengguna menekan tombol submit. - Sediakan pesan error yang spesifik dan
mudah dipahami.

### 7.3 Analysis

Tampilkan: - Thumbnail gambar yang sedang diperiksa. - Status aktual
dari backend. - Tahapan yang diketahui, bila API menyediakannya. - Pesan
bahwa durasi dapat bervariasi.

Jangan membuat progress persentase palsu. Jika backend hanya mengirim
`processing`, gunakan indikator proses tanpa mengklaim tahap tertentu.

### 7.4 Result

Urutan yang direkomendasikan:

1.  Header hasil: verdict, tanggal pemeriksaan, ID ringkas.
2.  Ringkasan kesimpulan.
3.  Klaim yang diperiksa.
4.  Alasan/analisis.
5.  Bukti pendukung dan bukti yang bertentangan (jika tersedia).
6.  Sumber referensi.
7.  Catatan keterbatasan.
8.  Aksi: salin link, periksa gambar lain, kembali ke riwayat.

Verdict UI yang disarankan: - `verified`: Terverifikasi - `false`: Tidak
benar / Hoaks (gunakan istilah final yang disepakati) - `misleading`:
Menyesatkan - `unverified`: Belum dapat diverifikasi -
`insufficient_evidence`: Bukti belum cukup

Status teknis `processing` dan `failed` bukan verdict.

### 7.5 History

-   List/card berisi thumbnail (jika diizinkan), klaim/judul ringkas,
    verdict, tanggal, dan link detail.
-   Search/filter hanya ditampilkan jika benar-benar diimplementasikan.
-   Sediakan loading skeleton, empty state, error state, dan
    pagination/infinite loading sesuai API.
-   Jangan menampilkan gambar atau hasil milik pengguna lain.

### 7.6 About / How it works

Jelaskan alur umum: ekstraksi teks, identifikasi klaim, pencarian
referensi, analisis bukti, hasil. Jelaskan bahwa hasil AI dapat keliru
dan pengguna sebaiknya membuka sumber asli.

------------------------------------------------------------------------

## 8. Frontend Architecture

``` text
Browser
  |
  v
React + TypeScript
  |-- Pages / Components
  |-- Local UI State
  |-- TanStack Query (server state)
  |-- API Client
  |
  v
Laravel REST API
  |
  |-- Queue / orchestration (backend responsibility)
  |-- Rust service (backend responsibility)
  |-- OCR / Search / AI provider (backend responsibility)
  |
  v
Backend database and file storage
```

### Aturan arsitektur

-   Browser hanya berkomunikasi dengan Laravel API.
-   Jangan memanggil GPT/Search provider langsung dari frontend.
-   API base URL disimpan dalam environment variable, misalnya
    `VITE_API_BASE_URL`.
-   Token rahasia tidak boleh memakai prefix `VITE_` karena variabel
    tersebut dapat masuk ke bundle browser.
-   Pisahkan API client, query hooks, page components, dan
    presentational components.
-   Gunakan TanStack Query untuk server state; gunakan React state untuk
    state UI lokal.
-   Definisikan TypeScript types berdasarkan kontrak API yang
    disepakati, bukan menebak response backend.

------------------------------------------------------------------------

## 9. Suggested Folder Structure

``` text
src/
├── app/
│   ├── App.tsx
│   ├── router.tsx
│   └── providers.tsx
├── components/
│   ├── ui/                  # shadcn/ui primitives
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── PageContainer.tsx
│   ├── upload/
│   │   ├── UploadZone.tsx
│   │   ├── ImagePreview.tsx
│   │   └── FileValidationMessage.tsx
│   ├── analysis/
│   │   ├── AnalysisStatus.tsx
│   │   └── AnalysisSteps.tsx
│   ├── result/
│   │   ├── VerdictHeader.tsx
│   │   ├── ClaimSection.tsx
│   │   ├── ExplanationSection.tsx
│   │   └── SourceList.tsx
│   └── history/
│       ├── HistoryList.tsx
│       └── HistoryItem.tsx
├── pages/
│   ├── HomePage.tsx
│   ├── AnalysisPage.tsx
│   ├── ResultPage.tsx
│   ├── HistoryPage.tsx
│   ├── AboutPage.tsx
│   └── NotFoundPage.tsx
├── features/
│   └── analyses/
│       ├── api/
│       │   └── analyses.api.ts
│       ├── hooks/
│       │   └── useAnalysis.ts
│       ├── schemas/
│       │   └── upload.schema.ts
│       └── types/
│           └── analysis.types.ts
├── lib/
│   ├── api-client.ts
│   ├── env.ts
│   └── utils.ts
├── hooks/
├── styles/
│   └── globals.css
└── main.tsx
```

------------------------------------------------------------------------

## 10. Conceptual ERD --- Frontend Data Requirements

> ERD ini menggambarkan entitas yang perlu dipahami dan ditampilkan
> frontend. Ini bukan instruksi final untuk membuat tabel database.
> Backend menentukan schema fisik, relasi, retention, dan akses.

``` mermaid
erDiagram
    USER ||--o{ ANALYSIS : owns
    GUEST_SESSION ||--o{ ANALYSIS : owns
    ANALYSIS ||--o{ CLAIM : extracts
    ANALYSIS ||--o{ SOURCE : references
    ANALYSIS ||--o| UPLOADED_IMAGE : has
    ANALYSIS ||--o{ ANALYSIS_EVENT : reports

    USER {
        string id
        string display_name
    }

    GUEST_SESSION {
        string session_id
        datetime expires_at
    }

    ANALYSIS {
        string id
        string owner_type
        string owner_id
        string status
        string verdict
        string summary
        datetime created_at
        datetime completed_at
    }

    UPLOADED_IMAGE {
        string id
        string analysis_id
        string preview_url
        string mime_type
        int file_size
    }

    CLAIM {
        string id
        string analysis_id
        string text
        string assessment
        string explanation
    }

    SOURCE {
        string id
        string analysis_id
        string title
        string publisher
        string url
        datetime published_at
        string relevance_note
    }

    ANALYSIS_EVENT {
        string id
        string analysis_id
        string stage
        string message
        datetime created_at
    }
```

### Entitas yang dikonsumsi frontend

  Entity          Tujuan
  --------------- ---------------------------------------------
  User            Identitas pengguna jika akun diterapkan
  GuestSession    Menghubungkan riwayat guest secara aman
  Analysis        Data utama pemeriksaan
  UploadedImage   Metadata/preview gambar sesuai izin akses
  Claim           Klaim yang diekstrak dari gambar
  Source          Referensi eksternal yang digunakan
  AnalysisEvent   Tahap/status proses bila disediakan backend

Catatan: - `owner_type` dan `owner_id` hanya konsep kepemilikan; backend
boleh memakai desain relasi lain. - `preview_url` bukan berarti URL file
harus publik. Gunakan URL sementara atau mekanisme akses aman sesuai
kebijakan backend. - Jika satu analisis dapat menghasilkan beberapa
klaim, gunakan relasi one-to-many seperti di atas. - Jika backend tidak
menyimpan event proses, frontend cukup membaca `status` dan
`progress_stage` dari Analysis.

------------------------------------------------------------------------

## 11. TypeScript Data Contracts

Contoh tipe awal untuk menyamakan bahasa frontend/backend. Finalisasi
setelah backend menyetujui API contract.

``` ts
export type AnalysisStatus =
  | "queued"
  | "processing"
  | "completed"
  | "failed";

export type Verdict =
  | "verified"
  | "false"
  | "misleading"
  | "unverified"
  | "insufficient_evidence";

export interface AnalysisSource {
  id: string;
  title: string;
  publisher?: string | null;
  url: string;
  published_at?: string | null;
  accessed_at?: string | null;
  relevance_note?: string | null;
}

export interface AnalysisClaim {
  id: string;
  text: string;
  assessment?: string | null;
  explanation?: string | null;
}

export interface Analysis {
  id: string;
  status: AnalysisStatus;
  progress_stage?: string | null;
  verdict?: Verdict | null;
  summary?: string | null;
  explanation?: string | null;
  image?: {
    preview_url?: string | null;
    mime_type?: string | null;
  } | null;
  claims: AnalysisClaim[];
  sources: AnalysisSource[];
  created_at: string;
  completed_at?: string | null;
  error_code?: string | null;
  error_message?: string | null;
}

export interface CreateAnalysisResponse {
  id: string;
  status: AnalysisStatus;
}
```

Jangan menganggap seluruh field selalu tersedia. Gunakan
nullable/optional sesuai response API final dan validasi response di
boundary API.

------------------------------------------------------------------------

## 12. API Contract Proposal

Endpoint berikut adalah **proposal untuk dibahas**, bukan klaim bahwa
backend sudah memilikinya.

  -----------------------------------------------------------------------
  Method                  Endpoint                Tujuan
  ----------------------- ----------------------- -----------------------
  `POST`                  `/api/analyses`         Upload gambar dan
                                                  membuat pemeriksaan

  `GET`                   `/api/analyses/{id}`    Mengambil
                                                  status/detail/hasil

  `GET`                   `/api/analyses`         Mengambil riwayat

  `DELETE`                `/api/analyses/{id}`    Menghapus pemeriksaan
                                                  jika didukung
  -----------------------------------------------------------------------

### Create analysis

Request: `multipart/form-data`

  Field        Type     Required
  ------------ -------- --------------------------------------
  `image`      File     Ya
  `language`   string   Opsional, default ditentukan backend

Response awal:

``` json
{
  "id": "analysis_123",
  "status": "queued"
}
```

### Get analysis

Contoh response selesai:

``` json
{
  "id": "analysis_123",
  "status": "completed",
  "verdict": "misleading",
  "summary": "Ringkasan hasil pemeriksaan.",
  "explanation": "Penjelasan berdasarkan bukti yang ditemukan.",
  "claims": [
    {
      "id": "claim_1",
      "text": "Klaim yang diperiksa",
      "assessment": "Konteks klaim tidak sesuai",
      "explanation": "Alasan penilaian."
    }
  ],
  "sources": [
    {
      "id": "source_1",
      "title": "Judul referensi",
      "publisher": "Nama penerbit",
      "url": "https://example.com/reference",
      "published_at": "2026-01-10",
      "relevance_note": "Menjelaskan konteks klaim."
    }
  ],
  "created_at": "2026-12-07T05:00:00Z",
  "completed_at": "2026-12-07T05:00:30Z"
}
```

### Error response proposal

``` json
{
  "error": {
    "code": "FILE_TOO_LARGE",
    "message": "Ukuran gambar melebihi batas yang diizinkan."
  }
}
```

### Integrasi status

-   Gunakan polling dengan interval yang wajar selama status `queued`
    atau `processing`, atau gunakan SSE/WebSocket jika backend
    menyediakan.
-   Hentikan polling saat `completed`, `failed`, atau halaman
    ditinggalkan.
-   Tangani timeout, offline, 401/403, 404, 413, 422, 429, dan 5xx.
-   Jangan menampilkan stack trace atau detail internal backend kepada
    pengguna.

------------------------------------------------------------------------

## 13. State Management

Pisahkan dua jenis state:

### UI/local state

-   File yang dipilih.
-   Preview URL.
-   Drag state.
-   Modal/dialog terbuka.
-   Filter yang sedang dipilih.
-   Copy feedback.

Gunakan React state/hooks.

### Server state

-   Hasil analisis.
-   Status proses.
-   Riwayat.
-   Detail sumber.

Gunakan TanStack Query untuk caching, loading/error state, refetch, dan
invalidation.

### State wajib per halaman

  Page          States
  ------------- -------------------------------------------------------------
  Home/Upload   Empty, Dragging, Selected, Invalid, Uploading
  Analysis      Queued, Processing, Network Error, Failed
  Result        Loading, Success, Partial Data, Not Found, Forbidden, Error
  History       Loading, Populated, Empty, Error

------------------------------------------------------------------------

## 14. Frontend Security & Privacy

-   Validasi file di frontend hanya untuk pengalaman pengguna; backend
    wajib melakukan validasi tipe file, ukuran, konten, dan scanning
    yang sesuai.
-   Jangan percaya ekstensi file saja.
-   Jangan menyimpan API key atau secret di bundle frontend.
-   Jangan memasukkan isi gambar atau data pribadi ke analytics/log
    frontend tanpa dasar dan persetujuan yang sesuai.
-   Hindari menyimpan screenshot di `localStorage`.
-   Revoke object URL setelah preview tidak digunakan.
-   Render teks dari AI sebagai teks biasa; sanitasi bila memang ada
    kebutuhan merender HTML/Markdown.
-   Tautan sumber eksternal harus memakai `https` bila tersedia dan
    dibuka dengan proteksi `rel="noopener noreferrer"` saat memakai tab
    baru.
-   Jangan menganggap hasil analisis sebagai nasihat resmi atau
    kepastian mutlak.
-   Backend harus menetapkan otorisasi untuk setiap ID analisis dan
    riwayat, termasuk guest session.
-   Sediakan kebijakan penghapusan data dan retensi yang jelas sebelum
    production.

------------------------------------------------------------------------

## 15. Responsive & Accessibility

### Responsive behavior

-   Mobile: satu kolom, upload panel full-width, CTA mudah dijangkau,
    sumber ditumpuk vertikal.
-   Tablet: konten tetap satu kolom atau dua kolom jika ruang cukup.
-   Desktop: hero editorial terpusat; result dapat memakai kolom utama
    dan panel metadata/sumber.
-   Hindari lebar tetap yang menyebabkan horizontal scroll.
-   Uji pada viewport kecil, tablet, dan desktop.

### Accessibility

-   Semua kontrol dapat digunakan dengan keyboard.
-   Upload input memiliki label yang jelas.
-   Focus state terlihat.
-   Gunakan semantic landmarks (`header`, `nav`, `main`, `footer`).
-   Berikan alt text yang sesuai untuk gambar informatif.
-   Gunakan `aria-live` untuk status upload/proses yang berubah.
-   Jangan mengandalkan warna saja untuk status.
-   Hormati `prefers-reduced-motion`.

------------------------------------------------------------------------

## 16. Testing Strategy

### Unit/component tests

-   File type dan size validation.
-   UploadZone: select, drag/drop, reject, replace, remove.
-   VerdictBadge: semua verdict dan fallback.
-   SourceCard: URL aman dan field opsional.
-   Formatting tanggal dan pesan error.

### Integration tests

-   Upload berhasil menerima `analysis_id`.
-   Polling berhenti saat status terminal.
-   Hasil menampilkan klaim dan sumber.
-   History menampilkan empty, populated, dan error states.
-   401/403/404/413/422/429/5xx ditangani.

### End-to-end tests

1.  Pengguna membuka Home.
2.  Upload gambar valid.
3.  Memulai pemeriksaan.
4.  Melihat status proses.
5.  Melihat hasil selesai dari mocked API.
6.  Membuka salah satu sumber.
7.  Melihat hasil tersebut di History sesuai akses yang diberikan.

Gunakan mock API untuk pengembangan frontend sebelum backend siap.

------------------------------------------------------------------------

## 17. Development Roadmap

### Phase 1 — Foundation & Design System

**Tujuan:** menyiapkan fondasi teknis dan visual sebelum membangun halaman.

- [x] Setup React + Vite + TypeScript.
- [x] Setup Tailwind dan shadcn/ui.
- [x] Setup alias `@/`.
- [x] Setup router dan providers.
- [x] Implementasikan design tokens dari Section 4.
- [x] Tetapkan typography, spacing, radius, border, shadow, dan breakpoint.
- [x] Buat Button, Card, Badge, Input, Skeleton, Container, dan Section.
- [x] Buat dokumentasi singkat penggunaan komponen dasar.

**Gate/hasil fase:** aplikasi berjalan, design tokens konsisten, dan komponen dasar dapat dipakai ulang.

### Phase 2 — Home & Upload

**Tujuan:** menyelesaikan pengalaman pertama pengguna dan pengiriman gambar.

- [x] Navbar dan footer.
- [x] Hero mengikuti referensi Reachable: editorial serif, italic accent,
      muted green, whitespace, CTA utama dan sekunder.
- [x] UploadZone dengan click-to-upload dan drag-and-drop.
- [x] Preview, replace, remove.
- [x] Validasi file dan pesan kesalahan.
- [x] Responsive states untuk mobile, tablet, desktop.
- [x] Buat mock API sementara jika backend belum tersedia.

**Gate/hasil fase:** pengguna dapat memilih gambar, melihat preview, dan
melihat validasi sebelum upload.

### Phase 3 — Analysis & Result

**Tujuan:** membuat alur proses dan laporan pemeriksaan mudah dipahami.

- [x] Analysis page dan status queued/processing/completed/failed.
- [x] Progress UI berdasarkan data aktual API.
- [x] Verdict header untuk semua jenis verdict.
- [x] Claim dan explanation sections.
- [x] Source list dengan publisher, tanggal, dan tautan jika tersedia.
- [x] Partial data, loading, error, retry, dan not-found states.
- [x] Tampilan “Belum dapat diverifikasi” dan “Bukti belum cukup”.

**Gate/hasil fase:** pengguna dapat memahami status proses dan membaca
hasil beserta sumber yang tersedia.

### Phase 4 — History

**Tujuan:** memungkinkan pengguna menemukan kembali pemeriksaan sebelumnya.

- [x] History list.
- [x] Thumbnail/metadata sesuai izin akses.
- [x] Empty/loading/error states.
- [x] Detail navigation.
- [x] Search/filter/pagination hanya jika didukung API.
- [x] Pastikan isolasi data guest/account mengikuti backend.

**Gate/hasil fase:** pengguna hanya melihat riwayat yang memang menjadi
hak aksesnya dan dapat membuka detail pemeriksaan.

### Phase 5 — API Integration & Quality Assurance

**Tujuan:** mengganti mock data dengan integrasi backend dan memastikan
MVP stabil.

- [x] Sepakati API contract dengan backend Laravel *(proposal terdokumentasi di `docs/API_CONTRACT.md`, siap disepakati final bersama backend)*.
- [x] Setup API client dan environment.
- [x] Integrasi upload *(siap beralih ke Laravel via `VITE_USE_MOCK_API=false`)*.
- [x] Integrasi status/polling atau mekanisme update yang disepakati.
- [x] Integrasi result dan history *(dengan validasi Zod boundary & normalisasi paginasi)*.
- [x] Tangani error HTTP, timeout, offline, dan rate limit.
- [x] Security/accessibility review.
- [x] Responsive testing.
- [x] Unit/component dan integration testing *(Vitest + Testing Library: 32 test lulus; Playwright E2E dapat ditambahkan saat backend/staging aktif)*.
- [x] Periksa build production dan konfigurasi deployment *(code splitting aktif, build lulus tanpa warning ukuran chunk)*.

**Gate/hasil fase:** alur utama upload → proses → hasil → riwayat berjalan
menggunakan API backend, tanpa secret AI di browser.

---

## 18. Definition of Done

Frontend MVP dapat dianggap siap ketika:

-   [x] Pengguna dapat memilih dan preview gambar.
-   [x] File invalid ditolak dengan pesan yang jelas.
-   [x] Pengguna dapat memulai pemeriksaan melalui API.
-   [x] Status proses mencerminkan response backend.
-   [x] Hasil menampilkan verdict, klaim, penjelasan, dan sumber yang
    tersedia.
-   [x] Status "belum dapat diverifikasi" dapat ditampilkan dengan
    benar.
-   [x] Riwayat hanya menampilkan data yang boleh diakses pengguna.
-   [x] Loading, empty, error, failed, dan not-found states tersedia.
-   [x] Layout berfungsi pada mobile, tablet, dan desktop.
-   [x] Tidak ada API secret di frontend bundle.
-   [x] Komponen utama lolos test yang relevan.

------------------------------------------------------------------------

## 19. Open Decisions --- Must Be Agreed With Backend

Hal berikut belum ditetapkan dan harus diputuskan bersama tim backend:

1.  Guest-only, akun wajib, atau guest dengan akun opsional.
2.  Cara guest session diidentifikasi dan diamankan.
3.  Batas ukuran, format, dan jumlah gambar.
4.  Apakah satu gambar menghasilkan satu atau beberapa klaim.
5.  Field final untuk verdict, confidence, explanation, dan sources.
6.  Apakah backend menyediakan progress stage atau hanya status umum.
7.  Polling, SSE, atau WebSocket untuk update status.
8.  Masa simpan gambar dan hasil analisis.
9.  Apakah hasil dapat dibagikan melalui URL publik atau privat.
10. Pagination, search, dan filter untuk riwayat.
11. Dukungan penghapusan analisis.
12. Bentuk error response dan rate-limit response.

------------------------------------------------------------------------

## 20. Working Agreement

-   Dokumen ini adalah **dokumen induk frontend** dan single source of truth.
-   Fase pengerjaan wajib diikuti berurutan; fase berikutnya dimulai setelah gate fase sebelumnya terpenuhi atau pengecualian disepakati.


-   `PROJECT.md` menjadi pedoman utama frontend.
-   Perubahan kontrak API harus dicatat dan disepakati dengan backend.
-   Jangan membuat data produksi palsu untuk menutupi API yang belum
    tersedia; gunakan mock data yang ditandai jelas.
-   Jangan mengimplementasikan business logic AI di frontend.
-   Prioritaskan alur upload → status → hasil sebelum fitur tambahan.
-   Setiap halaman harus memiliki loading, empty, dan error state yang
    sesuai.
-   Komponen reusable diletakkan pada folder yang sesuai dan tidak
    membuat abstraksi berlebihan.

**Prinsip akhir:** frontend bertugas membuat proses verifikasi mudah
dipahami, transparan, dan nyaman digunakan. Kebenaran hasil tetap
bergantung pada kualitas bukti dan proses verifikasi backend.
