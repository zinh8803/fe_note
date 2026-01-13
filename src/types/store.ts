import type { User } from "./user";

export interface AuthState {
  refreshToken: string | null;
  user: User | null;
  loading: boolean;
  signUp: (username: string, email: string, password: string) => Promise<void>;

  login: (email: string, password: string) => Promise<void>;

  profile: () => Promise<void>;

  logout: () => Promise<void>;
}
