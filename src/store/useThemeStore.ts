import { create } from "zustand";
import { persist } from "zustand/middleware";

interface ThemeState {
  isDark: boolean;
}

interface ThemeActions {
  toggleTheme: () => void;
}

type ThemeStore = ThemeState & ThemeActions;

// const useThemeStore = create<ThemeStore>((set) => ({
//   isDark: false,
//   toggleTheme: () => set((state) => ({ isDark: !state.isDark })),
// }));

const useThemeStore = create<ThemeStore>()(
  persist(
    (set) => ({
      isDark: false,
      toggleTheme: () => set((state) => ({ isDark: !state.isDark })),
    }),
    {
      name: "theme-storage",
    },
  ),
);

export { useThemeStore };
