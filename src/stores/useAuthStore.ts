import { create } from "zustand";
import { persist } from "zustand/middleware";
import { toast } from "sonner";
import { authService } from "@/services/authService";
import type { AuthState } from "@/types/store";

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      refreshToken: null,
      user: null,
      loading: false,

      signUp: async (username, email, password) => {
        try {
          set({ loading: true });
          await authService.signUp(username, email, password);
          toast.success("Registered successfully!");
        } catch (error) {
          console.log(error);
          toast.error("Failed to register. Please try again.");
        } finally {
          set({ loading: false });
        }
      },
      login: async (email, password) => {
        try {
          set({ loading: true });
          const data = await authService.login(email, password);

          console.log(
            "Login successful, received data:",
            data.data.refreshToken
          );
          set({ refreshToken: data.data.refreshToken });
          toast.success("Logged in successfully!");
        } catch (error) {
          console.log(error);
          toast.error("Failed to login. Please check your credentials.");
        } finally {
          set({ loading: false });
        }
      },
      profile: async () => {
        try {
          set({ loading: true });
          const user = await authService.profile();
          set({ user });
        } catch (error) {
          console.log(error);
          toast.error("Failed to fetch user profile.");
        } finally {
          set({ loading: false });
        }
      },
      logout: async () => {
        try {
          set({ loading: true });
          await authService.logout();
          set({ user: null, refreshToken: null });
          toast.success("Logged out successfully!");
        } catch (error) {
          console.log(error);
          toast.error("Failed to logout. Please try again.");
        } finally {
          set({ loading: false });
        }
      },
    }),
    {
      name: "auth-storage", // tên key trong localStorage
      partialize: (state) => ({
        refreshToken: state.refreshToken,
        user: state.user,
      }),
    }
  )
);
