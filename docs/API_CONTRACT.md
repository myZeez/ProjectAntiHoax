# API Contract Proposal — Frontend ↔ Laravel Backend

Dokumen ini merangkum kontrak integrasi yang saat ini diterapkan pada frontend (`src/features/analyses/api/analyses.api.ts` & `src/lib/api-client.ts`) untuk disepakati bersama tim backend Laravel.

## 1. Konfigurasi Environment

```env
# Base URL Laravel REST API tanpa trailing slash
VITE_API_BASE_URL=https://api.example.com/api

# Set ke false untuk menonaktifkan mock API dan menggunakan backend asli
VITE_USE_MOCK_API=false
```

- Semua permintaan browser **hanya** mengarah ke Laravel API (`credentials: "include"` aktif untuk cookie/session).
- Tidak ada secret/API key AI yang disimpan pada variabel `VITE_*`.

## 2. Daftar Endpoint

| Method | Endpoint | Tujuan |
| --- | --- | --- |
| `POST` | `/api/analyses` | Mengunggah gambar (`multipart/form-data`) dan memulai pemeriksaan |
| `GET` | `/api/analyses/{id}` | Mengambil status proses atau hasil pemeriksaan lengkap |
| `GET` | `/api/analyses` | Mengambil riwayat pemeriksaan milik sesi/akun saat ini (`?q=&verdict=&page=&per_page=`) |
| `DELETE` | `/api/analyses/{id}` | Opsional — menghapus pemeriksaan bila didukung backend |

## 3. Kontrak Payload

### `POST /api/analyses`
- **Request:** `multipart/form-data`
  - `image` (`File`, wajib — PNG/JPG/WebP, maks. 10 MB; backend wajib memvalidasi ulang tipe, ukuran, konten, dan keamanan)
  - `language` (`string`, opsional — default `"id"`)
- **Response (`201` / `202`):**
```json
{
  "id": "analysis_123",
  "status": "queued"
}
```

### `GET /api/analyses/{id}`
- **Status teknis:** `"queued" | "processing" | "completed" | "failed"`
- **Verdict (hanya saat `completed`):** `"verified" | "false" | "misleading" | "unverified" | "insufficient_evidence"`
- **Polling frontend:** Otomatis polling setiap 2 detik saat `queued`/`processing` dan berhenti pada status terminal (`completed`/`failed`) atau error `401`/`403`/`404`.

### `GET /api/analyses`
Frontend menerima baik array polos (`Analysis[]`) maupun format paginasi Laravel:
```json
{
  "data": [],
  "meta": {
    "current_page": 1,
    "per_page": 10,
    "total": 42,
    "last_page": 5
  }
}
```

### Format Error & Rate Limit
```json
{
  "error": {
    "code": "FILE_TOO_LARGE",
    "message": "Ukuran gambar melebihi batas yang diizinkan."
  }
}
```
- HTTP `429` disarankan menyertakan header `Retry-After` (dalam detik).
- Frontend otomatis menangani `401`, `403`, `404`, `408` (timeout), `413`, `422`, `429`, `5xx`, dan kondisi offline tanpa menampilkan stack trace internal.

## 4. Keputusan Terbuka Bersama Backend (PROJECT.md Section 19)
Sebelum menuju production, konfirmasi bersama tim backend:
1. Model akses: guest-only, akun wajib, atau guest dengan akun opsional.
2. Mekanisme cookie/session untuk isolasi riwayat guest.
3. Batas final ukuran/format gambar di server.
4. Apakah pembaruan status tetap polling atau beralih ke SSE/WebSocket.
5. Masa retensi gambar & hasil pemeriksaan serta kebijakan penghapusan data.
