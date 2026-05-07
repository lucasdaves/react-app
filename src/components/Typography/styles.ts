import { cva } from "class-variance-authority";

export const typographyStyles = cva("transition-colors duration-300", {
  variants: {
    variant: {
      h1: "text-3xl font-bold md:text-4xl",
      h2: "text-2xl font-semibold md:text-3xl",
      h3: "text-xl font-medium",
      body: "text-base font-regular",
      caption: "text-xs text-secondary",
    },
    font: {
      sans: "font-sans",
      roboto: "font-roboto",
      serif: "font-serif",
    },
    align: {
      left: "text-left",
      center: "text-center",
      right: "text-right",
    },
  },
  defaultVariants: {
    variant: "body",
    font: "sans",
    align: "left",
  },
});
