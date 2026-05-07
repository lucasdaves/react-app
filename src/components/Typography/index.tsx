import { type ElementType } from "react";
import { twMerge } from "tailwind-merge";
import { type TypographyProps } from "./types";
import { typographyStyles } from "./styles";

const variantMap: Record<string, ElementType> = {
  h1: "h1",
  h2: "h2",
  h3: "h3",
  body: "p",
  caption: "span",
};

export const Typography = ({
  variant = "body",
  font,
  align,
  children,
  className,
}: TypographyProps) => {
  const Component = variantMap[variant];

  return (
    <Component
      className={twMerge(typographyStyles({ variant, font, align }), className)}
    >
      {children}
    </Component>
  );
};
