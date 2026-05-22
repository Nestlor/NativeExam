import api from "./axios";
import type { WatchlistItem } from "@/types/models";

export const getWatchlist = async (): Promise<WatchlistItem[]> => {
  const res = await api.get("/watchlist/");
  return res.data;
};

export const addToWatchlist = async (imdb_id: string): Promise<WatchlistItem> => {
  const res = await api.post(`/watchlist/add/${imdb_id}/`);
  return res.data;
};

export const removeFromWatchlist = async (imdb_id: string): Promise<void> => {
  await api.delete(`/watchlist/delete/${imdb_id}/`);
};

export const updateWatchlistView = async (imdb_id: string): Promise<WatchlistItem> => {
  const res = await api.put(`/watchlist/view/${imdb_id}/`);
  return res.data;
};