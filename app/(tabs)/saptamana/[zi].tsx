import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { getMoodForDate, saveMood } from '@/utils/storage';
import { formatDateDisplay } from '@/utils/temporal';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const EMOJIS = ['😊', '😐', '😢', '😠', '🎉'];

export default function DayDetail() {
  const { zi } = useLocalSearchParams<{ zi: string }>();
  const router = useRouter();
  const colorScheme = useColorScheme() ?? 'light';

  const [selectedEmoji, setSelectedEmoji] = useState<string>('');
  const [note, setNote] = useState<string>('');

  useEffect(() => {
    if (zi) {
      loadDayData();
    }
  }, [zi]);

  const loadDayData = async () => {
    const data = await getMoodForDate(zi);
    if (data) {
      setSelectedEmoji(data.emoji);
      setNote(data.note);
    }
  };

  const handleSave = async () => {
    if (!selectedEmoji) {
      Alert.alert('Eroare', 'Te rugăm să selectezi un emoji.');
      return;
    }

    await saveMood(zi, selectedEmoji, note);
    Alert.alert('Salvat', 'Starea ta de spirit a fost salvată.', [
      { text: 'OK', onPress: () => router.back() }
    ]);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={[styles.container, { backgroundColor: Colors[colorScheme].background }]}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={[styles.dateTitle, { color: Colors[colorScheme].text }]}>
          {zi ? formatDateDisplay(zi) : 'Dată necunoscută'}
        </Text>

        <Text style={[styles.label, { color: Colors[colorScheme].text }]}>Cum te simți azi?</Text>
        <View style={styles.emojiContainer}>
          {EMOJIS.map((emoji) => (
            <TouchableOpacity
              key={emoji}
              style={[
                styles.emojiButton,
                selectedEmoji === emoji && styles.selectedEmojiButton
              ]}
              onPress={() => setSelectedEmoji(emoji)}
            >
              <Text style={styles.emojiText}>{emoji}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={[styles.label, { color: Colors[colorScheme].text }]}>Adaugă o notiță (opțional):</Text>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: colorScheme === 'dark' ? '#333' : '#fff',
              color: Colors[colorScheme].text,
              borderColor: colorScheme === 'dark' ? '#444' : '#ddd'
            }
          ]}
          multiline
          numberOfLines={4}
          placeholder="Scrie ceva despre ziua ta..."
          placeholderTextColor="#999"
          value={note}
          onChangeText={setNote}
        />

        <TouchableOpacity
          style={[styles.saveButton, { backgroundColor: Colors[colorScheme].tint }]}
          onPress={handleSave}
        >
          <Text style={styles.saveButtonText}>Salvează</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
  },
  dateTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 32,
    textAlign: 'center',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  emojiContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  emojiButton: {
    width: 56,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 28,
    backgroundColor: '#f0f0f0',
  },
  selectedEmojiButton: {
    backgroundColor: '#e0e0ff',
    borderWidth: 2,
    borderColor: '#007AFF',
  },
  emojiText: {
    fontSize: 32,
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    height: 120,
    textAlignVertical: 'top',
    marginBottom: 32,
  },
  saveButton: {
    padding: 18,
    borderRadius: 14,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
