import { useEffect, useState } from 'react';
import { View, Text, FlatList, TextInput, Button, ActivityIndicator, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { searchMovies, getAllMovies } from '@/api/movies';
import { getToken } from '@/storage/token';
import { addFavorite, deleteFavorite } from '@/api/favorites';
import { addToWatchlist, removeFromWatchlist } from '@/api/watchlist';
import MovieCard from '@/components/movie/MovieCard';
import type { Movie } from '@/types/models';

export default function Index() {
  const router = useRouter();

  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState("");
  const [showingSearch, setShowingSearch] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      const token = await getToken();
      if (!token) router.replace("/login");
    };
    checkAuth();
  }, []);

  useEffect(() => {
    loadDefaultMovies();
  }, []);

  const loadDefaultMovies = async () => {
    setLoading(true);
    setError("");
    setShowingSearch(false);
    try {
      const results = await getAllMovies();
      setMovies(results || []);
    } catch (e: any) {
      setError("Failed to load movies");
    } finally {
      setLoading(false);
    }
  };

  const handleAddToFavorites = async (imdb_id: string) => {
    try {
      await addFavorite(imdb_id);
      setError('Added to favorites!');
      setTimeout(() => setError(''), 2000);
    } catch (e: any) {
      console.log('Add to favorites error:', e);
      setError('Failed to add to favorites');
      setTimeout(() => setError(''), 2000);
    }
  };

  const search = async () => {
    if (!query.trim()) {
      setError('Enter movie name');
      return;
    }

    setSearching(true);
    setError('');
    setMovies([]);
    setShowingSearch(true);

    try {
      const results = await searchMovies(query);
      setMovies(results || []);
    } catch (e: any) {
      setError('Failed to search movies');
    } finally {
      setSearching(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{showingSearch ? "Search results" : "Popular movies"}</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter movie name"
        value={query}
        onChangeText={setQuery}
      />

      <Button title="Search" onPress={search} disabled={searching} color="#29435f" />
      {showingSearch && <Button title="Clear" onPress={loadDefaultMovies} color="#888" />}

      {error && <Text style={styles.error}>{error}</Text>}
      {loading && <ActivityIndicator style={{ marginTop: 10 }} />}

      <FlatList
        data={movies.filter((item) => item && item.imdb_id)}
        keyExtractor={(item, index) => item?.imdb_id || `movie-${index}`}
        ListEmptyComponent={
          !loading ? <Text style={styles.empty}>{showingSearch ? "No movies found" : "No movies available"}</Text> : null
        }
        renderItem={({ item }) => (
          <MovieCard
            movie={item}
            onOpen={() =>
              router.push({
                pathname: '/movie',
                params: { imdb_id: item.imdb_id },
              })
            }
            onFav={() => handleAddToFavorites(item.imdb_id)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 20,
    marginBottom: 10,
    color: "#000",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 8,
    borderRadius: 5,
    marginBottom: 10,
    backgroundColor: "#fff",
    color: "#000",
  },
  card: {
    padding: 10,
    borderBottomWidth: 1,
    borderColor: "#eee",
    backgroundColor: "#fff",
  },
  movieTitle: {
    fontSize: 16,
    marginBottom: 5,
    color: "#000",
  },
  empty: {
    marginTop: 20,
    textAlign: "center",
    color: "#666",
  },
  error: {
    color: "red",
    marginTop: 10,
    textAlign: "center",
  },
});