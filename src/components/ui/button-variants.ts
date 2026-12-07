import { cva } from "class-variance-authority";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-[color,background-color,border-color,box-shadow,transform] duration-200 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-primary hover:bg-primary-hover hover:shadow-primary-hover active:translate-y-px",
        secondary:
          "border border-border bg-surface text-foreground shadow-soft hover:border-border-strong hover:bg-secondary/60",
        outline:
          "border border-border-strong bg-transparent text-foreground hover:bg-surface hover:border-foreground/25",
        soft: "bg-primary-soft text-primary-hover hover:bg-primary-line/70",
        ghost: "bg-transparent text-foreground hover:bg-secondary/80",
        destructive:
          "bg-danger text-destructive-foreground shadow-soft hover:bg-danger/90",
        link: "text-primary underline-offset-4 hover:underline p-0 h-auto min-h-0",
      },
      size: {
        sm: "min-h-9 px-3.5 text-xs rounded-sm",
        default: "min-h-10 px-4 py-2 text-sm rounded-md",
        lg: "min-h-12 px-6 py-3 text-[15px] font-semibold rounded-lg",
        icon: "size-10 rounded-md",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);
