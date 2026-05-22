export interface User {
  id: number;
  username: string;
  email: string;
}

export interface AuthResponse {
  access: string;
  user: User;
}

export interface Movie {
  imdb_id: string;
  title: string;
  year: string;
  type: string;
  poster: string;
  plot?: string;
  imdb_rating?: string;
  view_count?: number;
}

export interface MovieSearchResult {
  Search: Movie[];
  totalResults: string;
}

export interface Favorite {
  id: number;
  movie: Movie;
  created_at: string;
}

export interface WatchlistItem {
  imdb_id: string;
  title: string;
  year: string;
  type: string;
  poster: string;
  last_viewed: string;
}
