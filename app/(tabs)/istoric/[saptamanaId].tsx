import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { getMoodData } from '@/utils/storage';
import { getDatesForWeekId, getDayName } from '@/utils/temporal';
import { useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function WeekDetail() {
  const { saptamanaId } = useLocalSearchParams<{ saptamanaId: string }>();
  const colorScheme = useColorScheme() ?? 'light';
  const [weekDates, setWeekDates] = useState<string[]>([]);
  const [moods, setMoods] = useState<Record<string, any>>({});

  useEffect(() => {
    if (saptamanaId) {
      const dates = getDatesForWeekId(saptamanaId);
      setWeekDates(dates);
      loadMoods();
    }
  }, [saptamanaId]);

  const loadMoods = async () => {
    const data = await getMoodData();
    setMoods(data);
  };

  const renderDayBoard = (dateString: string) => {
    const dayName = getDayName(dateString);
    const mood = moods[dateString];

    return (
      <View key={dateString} style={[styles.dayCard, { backgroundColor: colorScheme === 'dark' ? '#222' : '#fff' }]}>
        <View style={styles.headerRow}>
          <Text style={[styles.dayName, { color: Colors[colorScheme].text }]}>{dayName}</Text>
          <Text style={styles.dateText}>{dateString}</Text>
        </View>

        {mood ? (
          <View style={styles.moodContent}>
            <Text style={styles.emoji}>{mood.emoji}</Text>
            {mood.note ? (
              <Text style={[styles.noteText, { color: Colors[colorScheme].text }]}>{mood.note}</Text>
            ) : (
              <Text style={styles.noNoteText}>Nicio notiță adăugată.</Text>
            )}
          </View>
        ) : (
          <Text style={styles.emptyDayText}>Nicio stare înregistrată.</Text>
        )}
      </View>
    );
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colorScheme === 'dark' ? '#000' : '#f8f9fa' }]}>
      <View style={styles.content}>
        <Text style={[styles.title, { color: Colors[colorScheme].text }]}>
          Mood Board: {saptamanaId}
        </Text>
        {weekDates.map(renderDayBoard)}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  dayCard: {
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#eee',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    paddingBottom: 8,
  },
  dayName: {
    fontSize: 18,
    fontWeight: '600',
  },
  dateText: {
    fontSize: 12,
    color: '#888',
  },
  moodContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  emoji: {
    fontSize: 40,
  },
  noteText: {
    flex: 1,
    fontSize: 14,
    fontStyle: 'italic',
  },
  noNoteText: {
    fontSize: 14,
    color: '#aaa',
    fontStyle: 'italic',
  },
  emptyDayText: {
    color: '#ccc',
    textAlign: 'center',
    padding: 10,
  },
});
