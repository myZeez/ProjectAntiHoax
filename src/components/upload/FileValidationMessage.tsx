import { AlertCircle, CheckCircle2, Info, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export type ValidationMessageTone = "error" | "info" | "success" | "loading";

export interface FileValidationMessageProps {
  id?: string;
  tone: ValidationMessageTone;
  message: string;
  detail?: string;
  className?: string;
}

const TONE_STYLES: Record<ValidationMessageTone, string> = {
  error: "border-danger-border bg-danger-soft text-danger",
  info: "border-info-border bg-info-soft text-info",
  success: "border-primary-line bg-primary-soft text-primary-hover",
  loading: "border-border bg-secondary/70 text-foreground",
};

export function FileValidationMessage({
  id,
  tone,
  message,
  detail,
  className,
}: FileValidationMessageProps) {
  const isAlert = tone === "error";

  return (
    <div
      id={id}
      role={isAlert ? "alert" : "status"}
      aria-live={isAlert ? "assertive" : "polite"}
      className={cn(
        "flex items-start gap-2.5 rounded-lg border px-3.5 py-3 text-sm leading-relaxed",
        TONE_STYLES[tone],
        className,
      )}
    >
      {tone === "error" && (
        <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      )}
      {tone === "info" && (
        <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      )}
      {tone === "success" && (
        <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      )}
      {tone === "loading" && (
        <Loader2
          className="mt-0.5 size-4 shrink-0 motion-safe:animate-spin"
          aria-hidden="true"
        />
      )}

      <div className="space-y-0.5">
        <p className="font-medium">{message}</p>
        {detail && <p className="text-xs opacity-90">{detail}</p>}
      </div>
    </div>
  );
}
