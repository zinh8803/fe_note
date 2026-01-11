import { create } from "zustand";
import { toast } from "sonner";
import { authService } from "@/services/authService";
import type { AuthState } from "@/types/store";

export const useAuthStore = create<AuthState>((set) => ({
  accessToken: null,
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
      set({ accessToken: data.accessToken, user: data.user });
      toast.success("Logged in successfully!");
    } catch (error) {
      console.log(error);
      toast.error("Failed to login. Please check your credentials.");
    } finally {
      set({ loading: false });
    }
  },
}));
