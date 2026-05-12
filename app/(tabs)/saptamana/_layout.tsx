import { Stack } from 'expo-router';

export default function SaptamanaLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Săptămâna Curentă' }} />
      <Stack.Screen name="[zi]" options={{ title: 'Detalii Zi' }} />
    </Stack>
  );
}
