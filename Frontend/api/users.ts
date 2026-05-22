import api from "./axios";
import type { User } from "@/types/models";

export const getAllUsers = async (): Promise<User[]> => {
  const res = await api.get("/auth/users/");
  return res.data;
};
