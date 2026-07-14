export interface User {
  id: number | null;
  firstName: string;
  lastName: string;
  email: string;
  username: string;
  password: string;
  rol: "USER" | "ADMIN";
}

export interface AuthState {
  isAuthenticated: boolean;
  isLoading?: boolean;
  refreshToken: string;
  user: User | null;
}

export interface AuthCredentials {
  username: string;
  password: string;
}

