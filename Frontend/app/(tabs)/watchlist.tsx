import React, { useEffect, useState } from 'react';
import {
  View,
  FlatList,
  Text,
  ActivityIndicator,
  StyleSheet,
  Image,
  Pressable,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import { getWatchlist, removeFromWatchlist } from '@/api/watchlist';
import { getWatchlistLocal, saveWatchlistLocal } from '@/storage/watchlist';
import type { WatchlistItem } from '@/types/models';

export default function WatchlistScreen() {
  const router = useRouter();
  const [data, setData] = useState<WatchlistItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useFocusEffect(
    React.useCallback(() => {
      loadWatchlist();
    }, [])
  );

  useEffect(() => {
    const loadCache = async () => {
      const cached = await getWatchlistLocal();
      if (cached.length > 0) {
        setData(cached);
        setLoading(false);
      }
    };
    loadCache();
  }, []);

  const loadWatchlist = async () => {
    setError('');
    try {
      const watchlist = await getWatchlist();
      setData(watchlist || []);
    } catch (e: any) {
      setError('Failed to load watchlist');
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (imdb_id: string) => {
    try {
      await removeFromWatchlist(imdb_id);
      setData((prev) => prev.filter((item) => item.imdb_id !== imdb_id));
    } catch (e: any) {
      setError('Failed to remove from watchlist');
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
      data={data.filter((item) => item && item.imdb_id)}
      keyExtractor={(item, index) => item?.imdb_id || `watchlist-${index}`}
      ListEmptyComponent={
        <View style={styles.centerContainer}>
          <Text style={styles.empty}>No items in watchlist</Text>
        </View>
      }
      renderItem={({ item }) => (
        <View style={styles.card}>
          {item.poster && item.poster !== 'N/A' && (
            <Image
              source={{ uri: item.poster }}
              style={styles.poster}
              resizeMode="cover"
            />
          )}
          <View style={styles.content}>
            <Text style={styles.movieTitle} numberOfLines={2}>
              {item.title}
            </Text>
            <Text style={styles.meta}>{item.year}</Text>
            <Text style={styles.lastViewed}>
              Last viewed: {new Date(item.last_viewed).toLocaleDateString()}
            </Text>
            <View style={styles.actions}>
              <Pressable
                style={({ pressed }) => [styles.btn, pressed && { opacity: 0.7 }]}
                onPress={() =>
                  router.push({
                    pathname: '/movie',
                    params: { imdb_id: item.imdb_id },
                  })
                }
              >
                <Text style={styles.btnText}>View</Text>
              </Pressable>
              <Pressable
                style={({ pressed }) => [styles.btnRemove, pressed && { opacity: 0.7 }]}
                onPress={() => handleRemove(item.imdb_id)}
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
    marginBottom: 5,
    color: '#000',
  },
  meta: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  lastViewed: {
    fontSize: 11,
    color: '#999',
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
