import { Stack } from 'expo-router';
import React from 'react';

export default function FeedStackLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: true,
        headerStyle: {
          backgroundColor: '#007AFF',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen 
        name="index" 
        options={{ 
          title: 'Feed List',
          headerTitle: '📰 Feed',
        }} 
      />
      <Stack.Screen 
        name="FeedDetailScreen" 
        options={{ 
          title: 'Feed Detail',
          headerTitle: '📄 Feed Detail',
        }} 
      />
    </Stack>
  );
}
