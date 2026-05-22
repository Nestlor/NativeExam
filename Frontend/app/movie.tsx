import { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator, StyleSheet, ScrollView, Image, Pressable } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { getMovieDetail } from '../api/movies';
import { addFavorite, deleteFavorite } from '../api/favorites';
import { addToWatchlist, removeFromWatchlist } from '../api/watchlist';
import type { Movie } from '@/types/models';

export default function MovieDetailScreen() {
  const { imdb_id } = useLocalSearchParams<{ imdb_id: string }>();

  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [favLoading, setFavLoading] = useState(false);
  const [watchLoading, setWatchLoading] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isWatchlist, setIsWatchlist] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const loadMovie = async () => {
      if (!imdb_id) {
        setError('Invalid movie ID');
        setLoading(false);
        return;
      }

      try {
        const data = await getMovieDetail(imdb_id);
        setMovie(data);
      } catch (e: any) {
        setError('Failed to load movie details');
      } finally {
        setLoading(false);
      }
    };

    loadMovie();
  }, [imdb_id]);

  const handleToggleFavorite = async () => {
    if (!imdb_id || favLoading) return;

    setFavLoading(true);
    try {
      if (isFavorite) {
        await deleteFavorite(imdb_id);
        setMessage('Removed from favorites');
        setIsFavorite(false);
      } else {
        await addFavorite(imdb_id);
        setMessage('Added to favorites');
        setIsFavorite(true);
      }
      setTimeout(() => setMessage(''), 2000);
    } catch (e: any) {
      console.log('Favorite toggle error:', e);
      setMessage('Action failed');
      setTimeout(() => setMessage(''), 2000);
    } finally {
      setFavLoading(false);
    }
  };

  const handleToggleWatchlist = async () => {
    if (!imdb_id || watchLoading) return;

    setWatchLoading(true);
    try {
      if (isWatchlist) {
        await removeFromWatchlist(imdb_id);
        setMessage('Removed from watchlist');
        setIsWatchlist(false);
      } else {
        await addToWatchlist(imdb_id);
        setMessage('Added to watchlist');
        setIsWatchlist(true);
      }
      setTimeout(() => setMessage(''), 2000);
    } catch (e: any) {
      console.log('Watchlist toggle error:', e);
      setMessage('Action failed');
      setTimeout(() => setMessage(''), 2000);
    } finally {
      setWatchLoading(false);
    }
  };

  if (loading) return (
    <View style={styles.centerContainer}>
      <ActivityIndicator size="large" />
    </View>
  );
  
  if (error) return (
    <View style={styles.centerContainer}>
      <Text style={styles.error}>{error}</Text>
    </View>
  );
  
  if (!movie) return (
    <View style={styles.centerContainer}>
      <Text style={styles.error}>Movie not found</Text>
    </View>
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {movie.poster && movie.poster !== 'N/A' && (
        <Image
          source={{ uri: movie.poster }}
          style={styles.poster}
          resizeMode="contain"
        />
      )}

      <View style={styles.header}>
        <Text style={styles.title}>{movie.title}</Text>
      </View>

      <View style={styles.metaInfo}>
        <View style={styles.metaItem}>
          <Text style={styles.metaLabel}>Year</Text>
          <Text style={styles.metaValue}>{movie.year || 'N/A'}</Text>
        </View>
        <View style={styles.metaItem}>
          <Text style={styles.metaLabel}>Type</Text>
          <Text style={styles.metaValue}>{movie.type || 'N/A'}</Text>
        </View>
        {movie.imdb_rating && (
          <View style={styles.metaItem}>
            <Text style={styles.metaLabel}>Rating</Text>
            <Text style={styles.metaValue}>{movie.imdb_rating}/10</Text>
          </View>
        )}
      </View>

      <View style={styles.infoCard}>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>IMDB ID:</Text>
          <Text style={styles.infoValue}>{movie.imdb_id}</Text>
        </View>
        {movie.view_count !== undefined && (
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Views:</Text>
            <Text style={styles.infoValue}>{movie.view_count}</Text>
          </View>
        )}
      </View>

      {movie.plot && (
        <View style={styles.plotSection}>
          <Text style={styles.sectionTitle}>Plot</Text>
          <Text style={styles.plot}>{movie.plot}</Text>
        </View>
      )}

      {message && <Text style={styles.message}>{message}</Text>}

      <View style={styles.actions}>
        <Pressable
          style={({ pressed }) => [
            styles.btn,
            isFavorite ? styles.btnActive : styles.btnInactive,
            pressed && { opacity: 0.7 },
          ]}
          onPress={handleToggleFavorite}
          disabled={favLoading}
        >
          <Text style={styles.btnText}>
            {favLoading ? 'Loading...' : isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
          </Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.btn,
            isWatchlist ? styles.btnActive : styles.btnInactive,
            pressed && { opacity: 0.7 },
          ]}
          onPress={handleToggleWatchlist}
          disabled={watchLoading}
        >
          <Text style={styles.btnText}>
            {watchLoading ? 'Loading...' : isWatchlist ? 'Remove from Watchlist' : 'Add to Watchlist'}
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  poster: {
    width: '100%',
    height: 300,
    borderRadius: 10,
    marginBottom: 20,
    backgroundColor: '#e0e0e0',
  },
  header: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 10,
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#000',
  },
  metaInfo: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
    gap: 12,
  },
  metaItem: {
    flex: 1,
    paddingHorizontal: 8,
  },
  metaLabel: {
    fontSize: 11,
    color: '#999',
    fontWeight: '600',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  metaValue: {
    fontSize: 13,
    color: '#000',
    fontWeight: '600',
  },
  plotSection: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 10,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#000',
    marginBottom: 10,
  },
  plot: {
    fontSize: 14,
    lineHeight: 22,
    color: '#555',
  },
  actions: {
    gap: 12,
    marginBottom: 20,
  },
  btn: {
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  btnActive: {
    backgroundColor: '#244161',
  },
  btnInactive: {
    backgroundColor: '#2a2c4d',
  },
  btnText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  message: {
    backgroundColor: '#e8f5e9',
    color: '#2e7d32',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    textAlign: 'center',
    fontSize: 13,
  },
  error: {
    color: '#d32f2f',
    textAlign: 'center',
    fontSize: 14,
  },
  infoCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 10,
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  infoLabel: {
    fontSize: 12,
    color: '#999',
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  infoValue: {
    fontSize: 13,
    color: '#000',
    fontWeight: '500',
  },
});