import { type ReactNode } from "react";

export interface TypographyProps {
  variant?: "h1" | "h2" | "h3" | "body" | "caption";
  font?: "sans" | "roboto";
  align?: "left" | "center" | "right";
  children: ReactNode;
  className?: string;
}
