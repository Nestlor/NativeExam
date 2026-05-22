import api from "./axios";
import type { AuthResponse, User } from "@/types/models";

export const login = async (email: string, password: string): Promise<AuthResponse> => {
  const res = await api.post("/auth/login/", { email, password });
  return res.data;
};

export const register = async (username: string, email: string, password: string): Promise<AuthResponse> => {
  const res = await api.post("/auth/register/", { username, email, password });
  return res.data;
};

export const getProfile = async (): Promise<User> => {
  const res = await api.get("/auth/profile/");
  return res.data;
};

export const logout = async (): Promise<void> => {
  try {
    await api.post("/auth/logout/");
  } catch {
  }
};