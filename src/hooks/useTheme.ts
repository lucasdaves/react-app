import { useState, useEffect } from "react";

export type ThemeCode = "light" | "dark";

export interface ThemeOption {
  code: ThemeCode;
  labelKey: string;
}

export const useTheme = () => {
  const [theme, setTheme] = useState<ThemeCode>(() => {
    if (typeof window === "undefined") return "light";

    const savedTheme = localStorage.getItem("app-theme") as ThemeCode;
    if (savedTheme) return savedTheme;

    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;
    return prefersDark ? "dark" : "light";
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("app-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const availableThemes: ThemeOption[] = [
    { code: "light", labelKey: "theme.light" },
    { code: "dark", labelKey: "theme.dark" },
  ];

  return { theme, toggleTheme, setTheme, availableThemes };
};
