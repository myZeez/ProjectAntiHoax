import { useState } from "react";
import { Image as ImageIcon, RefreshCw, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatFileSize } from "@/features/analyses/schemas/upload.schema";

export interface ImagePreviewProps {
  file: File;
  previewUrl: string;
  detectedMimeType?: string;
  disabled?: boolean;
  onReplace: () => void;
  onRemove: () => void;
}

function formatMimeBadge(mime?: string): string {
  switch (mime) {
    case "image/png":
      return "PNG";
    case "image/jpeg":
      return "JPG";
    case "image/webp":
      return "WebP";
    default:
      return "Gambar";
  }
}

export function ImagePreview({
  file,
  previewUrl,
  detectedMimeType,
  disabled = false,
  onReplace,
  onRemove,
}: ImagePreviewProps) {
  const [dimensions, setDimensions] = useState<{
    width: number;
    height: number;
  } | null>(null);

  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden rounded-lg border border-border bg-background/80 p-3 sm:p-4">
        <img
          src={previewUrl}
          alt={`Pratinjau gambar yang dipilih: ${file.name}`}
          onLoad={(event) => {
            const img = event.currentTarget;
            if (img.naturalWidth > 0 && img.naturalHeight > 0) {
              setDimensions({
                width: img.naturalWidth,
                height: img.naturalHeight,
              });
            }
          }}
          className="mx-auto max-h-72 w-full rounded-sm object-contain sm:max-h-80"
        />
      </div>

      <div className="flex flex-col gap-3 rounded-lg border border-border bg-background/60 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-start gap-3">
          <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-md bg-primary-soft text-primary">
            <ImageIcon className="size-4" aria-hidden="true" />
          </span>
          <div className="min-w-0 space-y-1">
            <p
              className="truncate text-sm font-medium text-foreground"
              title={file.name}
            >
              {file.name}
            </p>
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <Badge variant="outline" className="px-2 py-0 text-[11px]">
                {formatMimeBadge(detectedMimeType ?? file.type)}
              </Badge>
              <span>{formatFileSize(file.size)}</span>
              {dimensions && (
                <span>
                  &middot; {dimensions.width} &times; {dimensions.height} px
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            disabled={disabled}
            onClick={onReplace}
          >
            <RefreshCw className="size-3.5" aria-hidden="true" />
            Ganti gambar
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={disabled}
            onClick={onRemove}
            className="text-danger hover:bg-danger-soft hover:text-danger"
          >
            <Trash2 className="size-3.5" aria-hidden="true" />
            Hapus
          </Button>
        </div>
      </div>
    </div>
  );
}
