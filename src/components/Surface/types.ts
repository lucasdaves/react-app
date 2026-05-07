import { type ReactNode } from "react";

export interface SurfaceProps {
  children: ReactNode;
  variant?: "solid" | "glass" | "ghost";
  rounded?: "none" | "sm" | "md" | "lg" | "xl" | "full";
  padding?: "none" | "xs" | "sm" | "md" | "lg";
  className?: string;
}
