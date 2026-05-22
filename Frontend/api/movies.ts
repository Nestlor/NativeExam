import api from "./axios";
import type { Movie } from "@/types/models";

export const getAllMovies = async (): Promise<Movie[]> => {
  const res = await api.get("/movies/all/");
  return res.data;
};

export const searchMovies = async (q: string): Promise<Movie[]> => {
  const res = await api.get(`/movies/search/?q=${q}`);
  return res.data;
};

export const getMovieDetail = async (id: string): Promise<Movie> => {
  const res = await api.get(`/movies/${id}/`);
  return res.data;
};