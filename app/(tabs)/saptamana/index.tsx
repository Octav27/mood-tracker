import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { getMoodData } from '@/utils/storage';
import { getCurrentWeekDates, getDayName } from '@/utils/temporal';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function SaptamanaIndex() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? 'light';
  const [weekDates, setWeekDates] = useState<string[]>([]);
  const [moods, setMoods] = useState<Record<string, any>>({});

  useEffect(() => {
    const dates = getCurrentWeekDates();
    setWeekDates(dates);

    loadMoods();
  }, []);

  const loadMoods = async () => {
    const data = await getMoodData();
    setMoods(data);
  };

  const renderDay = ({ item: dateString }: { item: string }) => {
    const dayName = getDayName(dateString);
    const mood = moods[dateString];

    return (
      <TouchableOpacity
        style={[styles.dayCard, { backgroundColor: Colors[colorScheme].background }]}
        onPress={() => router.push({
          pathname: '/(tabs)/saptamana/[zi]' as any,
          params: { zi: dateString }
        })}
      >
        <View style={styles.dayInfo}>
          <Text style={[styles.dayName, { color: Colors[colorScheme].text }]}>{dayName}</Text>
          <Text style={styles.dateText}>{dateString}</Text>
        </View>
        <View style={styles.moodInfo}>
          {mood ? (
            <Text style={styles.emoji}>{mood.emoji}</Text>
          ) : (
            <IconSymbol name="plus.circle" size={24} color="#ccc" />
          )}
          <IconSymbol name="chevron.right" size={20} color="#ccc" />
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colorScheme === 'dark' ? '#000' : '#f8f9fa' }]}>
      <FlatList
        data={weekDates}
        renderItem={renderDay}
        keyExtractor={(item) => item}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    padding: 16,
  },
  dayCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    marginBottom: 12,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  dayInfo: {
    flex: 1,
  },
  dayName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  dateText: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  moodInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  emoji: {
    fontSize: 32,
  },
});
