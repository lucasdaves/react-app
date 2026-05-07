import { cva } from "class-variance-authority";

export const containerStyles = cva("flex p-1 rounded-lg border w-fit", {
  variants: {
    variant: {
      solid: "bg-surface border-neutral/10",
      ghost: "bg-transparent border-transparent",
    },
  },
  defaultVariants: {
    variant: "solid",
  },
});

export const buttonStyles = cva(
  "flex items-center gap-2 px-4 py-2 rounded-md transition-all duration-200",
  {
    variants: {
      isActive: {
        true: "bg-primary text-background shadow-sm",
        false: "text-neutral hover:bg-neutral/5",
      },
    },
    defaultVariants: {
      isActive: false,
    },
  },
);
