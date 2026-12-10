// Part C – saves and loads the recent list with AsyncStorage.
import AsyncStorage from '@react-native-async-storage/async-storage';

export const RECENT_KEY = 'recent-searches';

export async function loadRecent(): Promise<string[]> {
  try {
    const text = await AsyncStorage.getItem(RECENT_KEY);
    if (!text) return [];
    const data: unknown = JSON.parse(text);
    if (!Array.isArray(data)) return [];
    return data.filter((item): item is string => typeof item === 'string');
  } catch {
    return [];
  }
}

export async function saveRecent(list: string[]): Promise<void> {
  try {
    await AsyncStorage.setItem(RECENT_KEY, JSON.stringify(list));
  } catch {
    // storage is not available – the app still works, the list is just not kept
  }
}
