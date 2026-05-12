import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { getMoodData } from '@/utils/storage';
import { getWeekIdentifier } from '@/utils/temporal';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function IstoricIndex() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? 'light';
  const [weeks, setWeeks] = useState<string[]>([]);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    const data = await getMoodData();
    const weekIds = new Set<string>();

    Object.keys(data).forEach(dateStr => {
      weekIds.add(getWeekIdentifier(dateStr));
    });

    // Sortare saptamani (cea mai recenta prima)
    setWeeks(Array.from(weekIds).sort().reverse());
  };

  const renderWeek = ({ item: weekId }: { item: string }) => {
    const [year, weekNum] = weekId.split('-');

    return (
      <TouchableOpacity
        style={[styles.weekCard, { backgroundColor: Colors[colorScheme].background }]}
        onPress={() => router.push({
          pathname: '/(tabs)/istoric/[saptamanaId]' as any,
          params: { saptamanaId: weekId }
        })}
      >
        <View style={styles.weekInfo}>
          <Text style={[styles.weekTitle, { color: Colors[colorScheme].text }]}>
            Săptămâna {weekNum}
          </Text>
          <Text style={styles.yearText}>{year}</Text>
        </View>
        <IconSymbol name="chevron.right" size={20} color="#ccc" />
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colorScheme === 'dark' ? '#000' : '#f8f9fa' }]}>
      {weeks.length > 0 ? (
        <FlatList
          data={weeks}
          renderItem={renderWeek}
          keyExtractor={(item) => item}
          contentContainerStyle={styles.listContent}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <IconSymbol name="calendar.badge.exclamationmark" size={64} color="#ccc" />
          <Text style={styles.emptyText}>Nu există date salvate încă.</Text>
        </View>
      )}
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
  weekCard: {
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
  weekInfo: {
    flex: 1,
  },
  weekTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  yearText: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyText: {
    marginTop: 16,
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
  },
});
