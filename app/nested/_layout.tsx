import { Tabs } from 'expo-router';
import React from 'react';
import { Text } from 'react-native';

export default function NestedLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: '#8E8E93',
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopWidth: 1,
          borderTopColor: '#e0e0e0',
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
      }}
    >
      <Tabs.Screen 
        name="feed" 
        options={{ 
          title: 'Feed',
          tabBarIcon: ({ color, size }) => (
            <TabBarIcon name="feed" color={color} size={size} />
          ),
        }} 
      />
      <Tabs.Screen 
        name="messages" 
        options={{ 
          title: 'Messages',
          tabBarIcon: ({ color, size }) => (
            <TabBarIcon name="messages" color={color} size={size} />
          ),
        }} 
      />
    </Tabs>
  );
}
function TabBarIcon({ name, color, size }: { name: string; color: string; size: number }) {
  const iconMap = {
    feed: '📰',
    messages: '💬'
  };
  
  return (
    <Text style={{ fontSize: size, color }}>
      {iconMap[name as keyof typeof iconMap]}
    </Text>
  );
}
