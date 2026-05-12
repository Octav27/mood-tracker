import { Stack } from 'expo-router';

export default function IstoricLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Istoric Săptămâni' }} />
      <Stack.Screen name="[saptamanaId]" options={{ title: 'Mood Board' }} />
    </Stack>
  );
}
