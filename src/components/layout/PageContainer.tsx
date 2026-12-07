import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const containerVariants = cva("mx-auto w-full px-4 sm:px-6 lg:px-8", {
  variants: {
    size: {
      narrow: "max-w-3xl",
      default: "max-w-[75rem]",
      wide: "max-w-7xl",
    },
  },
  defaultVariants: {
    size: "default",
  },
});

export interface ContainerProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof containerVariants> {
  as?: "div" | "main" | "header" | "footer" | "article";
}

function Container({
  as: Comp = "div",
  size,
  className,
  ...props
}: ContainerProps) {
  return (
    <Comp
      data-slot="container"
      className={cn(containerVariants({ size }), className)}
      {...props}
    />
  );
}

/** Alias matching PROJECT.md Section 9 folder specification. */
const PageContainer = Container;

export { Container, PageContainer };
