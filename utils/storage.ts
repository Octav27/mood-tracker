import AsyncStorage from '@react-native-async-storage/async-storage';

export type MoodEntry = {
  emoji: string;
  note: string;
};

// Data format: { "YYYY-MM-DD": { emoji: "😊", note: "..." } }
const MOOD_DATA_KEY = '@mood_data';

export const saveMood = async (dateString: string, emoji: string, note: string) => {
  try {
    const existingDataStr = await AsyncStorage.getItem(MOOD_DATA_KEY);
    const existingData = existingDataStr ? JSON.parse(existingDataStr) : {};
    
    existingData[dateString] = { emoji, note };
    
    await AsyncStorage.setItem(MOOD_DATA_KEY, JSON.stringify(existingData));
  } catch (e) {
    console.error("Failed to save mood:", e);
  }
};

export const getMoodData = async () => {
  try {
    const dataStr = await AsyncStorage.getItem(MOOD_DATA_KEY);
    return dataStr ? JSON.parse(dataStr) : {};
  } catch (e) {
    console.error("Failed to load mood data:", e);
    return {};
  }
};

export const getMoodForDate = async (dateString: string): Promise<MoodEntry | null> => {
  const data = await getMoodData();
  return data[dateString] || null;
};
