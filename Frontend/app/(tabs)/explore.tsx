import React, { useEffect, useState } from 'react';
import { View, FlatList, Text, ActivityIndicator, StyleSheet, Image, Pressable } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import { getFavorites, deleteFavorite } from '@/api/favorites';
import { getFavoritesLocal, saveFavoritesLocal } from '@/storage/favorites';
import type { Favorite } from '@/types/models';

export default function FavoritesScreen() {
  const router = useRouter();
  const [data, setData] = useState<Favorite[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useFocusEffect(
    React.useCallback(() => {
      loadFavorites();
    }, [])
  );

  useEffect(() => {
    const loadCache = async () => {
      const cached = await getFavoritesLocal();
      if (cached.length > 0) {
        setData(cached);
        setLoading(false);
      }
    };
    loadCache();
  }, []);

  const loadFavorites = async () => {
    setError('');
    try {
      const favorites = await getFavorites();
      setData(favorites || []);
      await saveFavoritesLocal(favorites || []);
    } catch (e: any) {
      setError('Failed to load favorites');
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (imdb_id: string) => {
    try {
      await deleteFavorite(imdb_id);
      setData((prev) => prev.filter((item) => item.movie.imdb_id !== imdb_id));
    } catch (e: any) {
      setError('Failed to remove from favorites');
    }
  };

  if (loading && data.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <FlatList
      data={data.filter((item) => item && item.movie)}
      keyExtractor={(item, index) => item?.id?.toString() || item?.movie?.imdb_id || `favorite-${index}`}
      ListEmptyComponent={
        <View style={styles.centerContainer}>
          <Text style={styles.empty}>No favorites yet</Text>
        </View>
      }
      renderItem={({ item }) => (
        <View style={styles.card}>
          {item.movie.poster && item.movie.poster !== 'N/A' && (
            <Image
              source={{ uri: item.movie.poster }}
              style={styles.poster}
              resizeMode="cover"
            />
          )}
          <View style={styles.content}>
            <Text style={styles.movieTitle} numberOfLines={2}>
              {item.movie.title}
            </Text>
            <Text style={styles.meta}>{item.movie.year}</Text>
            <View style={styles.actions}>
              <Pressable
                style={({ pressed }) => [styles.btn, pressed && { opacity: 0.7 }]}
                onPress={() =>
                  router.push({
                    pathname: '/movie',
                    params: { imdb_id: item.movie.imdb_id },
                  })
                }
              >
                <Text style={styles.btnText}>View</Text>
              </Pressable>
              <Pressable
                style={({ pressed }) => [styles.btnRemove, pressed && { opacity: 0.7 }]}
                onPress={() => handleRemove(item.movie.imdb_id)}
              >
                <Text style={styles.btnText}>Remove</Text>
              </Pressable>
            </View>
          </View>
        </View>
      )}
      style={styles.list}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 10,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 10,
    marginBottom: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  poster: {
    width: 80,
    height: 120,
    backgroundColor: '#e0e0e0',
  },
  content: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
  },
  movieTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: "#000",
    marginBottom: 5,
  },
  meta: {
    fontSize: 12,
    color: '#666',
    marginBottom: 10,
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  btn: {
    flex: 1,
    backgroundColor: '#4a90e2',
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center',
  },
  btnRemove: {
    flex: 1,
    backgroundColor: '#ff6b6b',
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center',
  },
  btnText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  empty: {
    fontSize: 14,
    color: '#999',
  },
  error: {
    color: 'red',
    fontSize: 14,
    textAlign: 'center',
  },
});