import { cva } from "class-variance-authority";

export const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium leading-5 whitespace-nowrap transition-colors [&_svg]:size-3.5 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "border-primary-line bg-primary-soft text-primary-hover",
        secondary: "border-border bg-secondary text-foreground",
        outline: "border-border-strong bg-surface text-foreground",
        verified: "border-primary-line bg-primary-soft text-primary-hover",
        warning: "border-warning-border bg-warning-soft text-warning",
        danger: "border-danger-border bg-danger-soft text-danger",
        info: "border-info-border bg-info-soft text-info",
        muted: "border-border bg-muted-surface text-muted-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);
