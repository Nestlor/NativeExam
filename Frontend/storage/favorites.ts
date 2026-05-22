import AsyncStorage from "@react-native-async-storage/async-storage";
import type { Favorite } from "@/types/models";

const KEY = "favorites";

export const getFavoritesLocal = async (): Promise<Favorite[]> => {
  try {
    const data = await AsyncStorage.getItem(KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error("Error reading favorites cache:", e);
    return [];
  }
};

export const saveFavoritesLocal = async (favorites: Favorite[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(favorites));
  } catch (e) {
    console.error("Error saving favorites:", e);
  }
};

export const clearFavoritesLocal = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(KEY);
  } catch (e) {
    console.error("Error clearing favorites cache:", e);
  }
};