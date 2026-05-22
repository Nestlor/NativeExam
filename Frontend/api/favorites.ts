import api from "./axios";
import type { Favorite } from "@/types/models";

export const getFavorites = async (): Promise<Favorite[]> => {
  const res = await api.get("/favorites/");
  return res.data;
};

export const addFavorite = async (imdb_id: string): Promise<Favorite> => {
  const res = await api.post(`/favorites/add/${imdb_id}/`);
  return res.data;
};

export const deleteFavorite = async (imdb_id: string): Promise<void> => {
  await api.delete(`/favorites/delete/${imdb_id}/`);
};