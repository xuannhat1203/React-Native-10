import { Stack } from 'expo-router';
import React from 'react';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" options={{ title: 'Main Menu' }} />
      <Stack.Screen name="nested" options={{ headerShown: false }} />
      <Stack.Screen name="(drawer)" options={{ headerShown: false }} />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="stack" options={{ headerShown: false }} />
      <Stack.Screen name="DetailPage" options={{ title: 'Detail Page' }} />
    </Stack>
  );
}
