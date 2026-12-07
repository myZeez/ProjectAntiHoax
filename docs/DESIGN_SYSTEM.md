# Design System & Komponen Dasar (Phase 1)

Dokumentasi ringkas penggunaan design tokens, tipografi, layout, dan komponen UI reusable yang mengacu pada `PROJECT.md` Section 4.

## 1. Design Tokens

Seluruh token didefinisikan di `src/styles/globals.css` dan dipetakan melalui `@theme inline` untuk Tailwind CSS v4.

| Token | Nilai | Penggunaan | Utility Tailwind |
| --- | --- | --- | --- |
| `--background` | `#F7F8F5` | Latar utama halaman | `bg-background` |
| `--surface` | `#FFFFFF` | Card dan panel | `bg-surface` |
| `--foreground` | `#292D29` | Teks utama | `text-foreground` |
| `--muted` | `#70766F` | Placeholder & ikon sekunder | `text-muted` |
| `--muted-foreground` | `#585E57` | Teks sekunder (kontras WCAG AA di atas `#F7F8F5`) | `text-muted-foreground` |
| `--primary` | `#2E7D5B` | CTA utama dan aksen | `bg-primary`, `text-primary` |
| `--primary-hover` | `#256B4C` | Hover CTA utama | `hover:bg-primary-hover` |
| `--primary-soft` | `#E7F1EB` | Surface aksen lembut | `bg-primary-soft` |
| `--primary-line` | `#CFE4D8` | Garis/highlight editorial mint | `bg-primary-line`, `border-primary-line` |
| `--border` | `#E5E9E4` | Garis pembatas | `border-border` |
| `--warning` | `#A97820` | Status perlu perhatian (`misleading`) | `text-warning`, `bg-warning-soft` |
| `--danger` | `#B54747` | Status klaim salah (`false`) | `text-danger`, `bg-danger-soft` |
| `--info` | `#426B91` | Informasi netral (`unverified`) | `text-info`, `bg-info-soft` |

## 2. Tipografi, Radius, Shadow & Breakpoint

- **Display / Headline:** `font-editorial` (`Source Serif 4`, fallback serif sistem). Kombinasikan regular + `<em>` italic hijau (`text-primary italic`) dan opsional `.editorial-highlight` untuk frasa kunci.
- **Body / UI:** `font-sans` (`Inter`, fallback sans-serif sistem).
- **ID Teknis:** `font-mono` (system monospace, tanpa memuat font eksternal tambahan).
- **Radius:** `rounded-sm` (`8px`), `rounded-md` (`10px`, tombol & input), `rounded-lg` (`14px`), `rounded-xl` (`20px`, card/panel), `rounded-full` (badge).
- **Shadow:** `shadow-soft`, `shadow-card`, `shadow-primary`, `shadow-primary-hover`.
- **Breakpoint (mobile-first):** `sm` (`640px`), `md` (`768px`), `lg` (`1024px`), `xl` (`1280px`).

## 3. Komponen Dasar

### `Button` (`@/components/ui/button`)
- **Variants:** `default` (hijau utama), `secondary` (outline putih/surface), `outline`, `soft`, `ghost`, `destructive`, `link`.
- **Sizes:** `sm`, `default`, `lg`, `icon`.
- Mendukung `asChild` (via `@radix-ui/react-slot`) untuk membungkus `<Link>`.

```tsx
import { Button } from "@/components/ui/button";

<Button size="lg">Periksa informasi</Button>
<Button variant="secondary">Ganti gambar</Button>
```

### `Card` (`@/components/ui/card`)
Subkomponen: `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`.

```tsx
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

<Card>
  <CardHeader>
    <CardTitle>Ringkasan hasil</CardTitle>
    <CardDescription>Berdasarkan sumber referensi yang ditemukan.</CardDescription>
  </CardHeader>
  <CardContent>...</CardContent>
</Card>
```

### `Badge` (`@/components/ui/badge`)
- **Variants:** `default`, `secondary`, `outline`, `verified`, `warning`, `danger`, `info`, `muted`.
- **Aturan aksesibilitas:** Selalu sertakan teks dan ikon (`aria-hidden="true"` pada ikon), jangan hanya mengandalkan warna.

```tsx
import { CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

<Badge variant="verified">
  <CheckCircle2 aria-hidden="true" />
  Terverifikasi
</Badge>
```

### `Input` (`@/components/ui/input`)
- Selalu pasangkan dengan `<label htmlFor="...">` eksplisit.
- Gunakan `aria-invalid="true"` dan `aria-describedby` saat menampilkan pesan error.

```tsx
import { Input } from "@/components/ui/input";

<label htmlFor="search-history">Cari riwayat</label>
<Input id="search-history" placeholder="Masukkan kata kunci" />
```

### `Skeleton` (`@/components/ui/skeleton`)
- Secara otomatis menandai `aria-hidden="true"` dan hanya beranimasi ketika `prefers-reduced-motion: no-preference`.

```tsx
import { Skeleton } from "@/components/ui/skeleton";

<Skeleton className="h-5 w-48" />
```

### `Container` / `PageContainer` (`@/components/layout/PageContainer`)
- **Sizes:** `narrow` (`max-w-3xl`), `default` (`max-w-[75rem]`), `wide` (`max-w-7xl`).
- **Prop `as`:** `div` | `main` | `header` | `footer` | `article`.

### `Section` (`@/components/layout/Section`)
- **Spacing:** `none`, `sm`, `md`, `lg`.
- **Tone:** `default`, `surface`, `soft`.
- **Prop `as`:** `section` | `div` | `aside`.
