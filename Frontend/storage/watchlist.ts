import AsyncStorage from '@react-native-async-storage/async-storage';
import type { WatchlistItem } from '@/types/models';

const KEY = 'watchlist';

export const getWatchlistLocal = async (): Promise<WatchlistItem[]> => {
  try {
    const data = await AsyncStorage.getItem(KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

export const saveWatchlistLocal = async (data: WatchlistItem[]) => {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(data));
  } catch {
  }
};

export const clearWatchlistLocal = async () => {
  try {
    await AsyncStorage.removeItem(KEY);
  } catch {
  }
};
