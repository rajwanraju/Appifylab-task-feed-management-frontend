import api from "@/src/lib/axios";
import type { AuthResponse, LoginInput, RegisterInput } from "@/src/types";

export const authService = {
  async login(data: LoginInput): Promise<AuthResponse> {
    const response = await api.post("/auth/login", data);
    return response.data.data;
  },

  async register(data: RegisterInput): Promise<AuthResponse> {
    const response = await api.post("/auth/register", data);
    return response.data.data;
  },

  async getMe() {
    const response = await api.get("/auth/me");
    return response.data.data;
  },
};
