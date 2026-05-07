import { cva } from "class-variance-authority";

export const surfaceStyles = cva("transition-all duration-300", {
  variants: {
    variant: {
      solid: "bg-surface border border-neutral/10 shadow-sm",
      glass:
        "bg-surface/40 backdrop-blur-xl border border-white/4 text-neutral shadow-sm",
      ghost: "bg-transparent border-transparent",
    },
    rounded: {
      none: "rounded-none",
      sm: "rounded-sm",
      md: "rounded-md",
      lg: "rounded-lg",
      xl: "rounded-xl",
      full: "rounded-full",
    },
    padding: {
      none: "p-0",
      xs: "p-1",
      sm: "p-2",
      md: "p-4",
      lg: "p-6",
    },
  },
  defaultVariants: {
    variant: "solid",
    rounded: "lg",
    padding: "xs",
  },
});
