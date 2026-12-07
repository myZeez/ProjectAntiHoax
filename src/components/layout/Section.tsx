import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const sectionVariants = cva("w-full", {
  variants: {
    spacing: {
      none: "py-0",
      sm: "py-10 sm:py-12",
      md: "py-14 sm:py-18 lg:py-20",
      lg: "py-18 sm:py-24 lg:py-28",
    },
    tone: {
      default: "bg-transparent",
      surface: "bg-surface border-y border-border",
      soft: "bg-primary-soft/45 border-y border-border",
    },
  },
  defaultVariants: {
    spacing: "md",
    tone: "default",
  },
});

export interface SectionProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof sectionVariants> {
  as?: "section" | "div" | "aside";
}

function Section({
  as: Comp = "section",
  spacing,
  tone,
  className,
  ...props
}: SectionProps) {
  return (
    <Comp
      data-slot="section"
      className={cn(sectionVariants({ spacing, tone }), className)}
      {...props}
    />
  );
}

export { Section };
