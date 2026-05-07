import { twMerge } from "tailwind-merge";
import { surfaceStyles } from "./styles";
import type { SurfaceProps } from "./types";

export const Surface = ({
  children,
  variant,
  rounded,
  padding,
  className,
}: SurfaceProps) => {
  return (
    <div
      className={twMerge(
        surfaceStyles({ variant, rounded, padding }),
        className,
      )}
    >
      {children}
    </div>
  );
};
