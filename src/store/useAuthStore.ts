import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AuthState {
  email: string;
  password: string;
  token: string;
  refreshToken: string;
}

interface AuthActions {
  setTokens(token: string, refreshToken: string): void;
  hasTokens(): boolean;
  login(email: string, password: string): void;
  logout(): void;
}

type AuthStore = AuthState & AuthActions;

// const useAuthStore = create<AuthStore>((set, get) => ({
//   email: "",
//   password: "",
//   token: "",
//   refreshToken: "",
//   hasTokens: () => {
//     const { token, refreshToken } = get();
//     return token !== "" && refreshToken !== "";
//   },
//   setTokens: (token, refreshToken) => set({ token, refreshToken }),
//   login: (email, password) => set({ email, password }),
//   logout: () => set({ email: "", password: "", token: "", refreshToken: "" }),
// }));

const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      email: "",
      password: "",
      token: "",
      refreshToken: "",
      hasTokens: () => {
        const { token, refreshToken } = get();
        return token !== "" && refreshToken !== "";
      },
      setTokens: (token, refreshToken) => set({ token, refreshToken }),
      login: (email, password) => set({ email, password }),
      logout: () =>
        set({ email: "", password: "", token: "", refreshToken: "" }),
    }),
    {
      name: "auth-storage",
    },
  ),
);

export { useAuthStore };
