import { Stack } from 'expo-router';
import React from 'react';

export default function StackLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen 
        name="HomeScreen" 
        options={{ 
          title: 'Product Store',
        }} 
      />
      <Stack.Screen 
        name="ProductDetailsScreen" 
        options={{ 
          title: 'Product Details',
        }} 
      />
    </Stack>
  );
}
