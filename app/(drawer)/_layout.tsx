import { Drawer } from 'expo-router/drawer';
import React from 'react';
import { TouchableOpacity, Text } from 'react-native';

export default function DrawerLayout() {
  return (
    <Drawer
      screenOptions={{
        headerShown: true,
        drawerStyle: {
          backgroundColor: '#f5f5f5',
          width: 280,
        },
        drawerActiveTintColor: '#007AFF',
        drawerInactiveTintColor: '#666',
        drawerLabelStyle: {
          fontSize: 16,
          fontWeight: '500',
        },
        headerStyle: {
          backgroundColor: '#007AFF',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Drawer.Screen 
        name="index" 
        options={{ 
          title: 'Home',
          drawerLabel: 'Home',
          headerTitle: 'Home Screen',
          headerLeft: () => (
            <TouchableOpacity 
              style={{ marginLeft: 15 }}
              onPress={() => {
                // This will be handled by the drawer automatically
              }}
            >
              <Text style={{ color: '#fff', fontSize: 18, fontWeight: 'bold' }}>☰</Text>
            </TouchableOpacity>
          ),
        }} 
      />
      <Drawer.Screen 
        name="NotificationsScreen" 
        options={{ 
          title: 'Notifications',
          drawerLabel: 'Notifications',
          headerTitle: 'Notifications Screen',
          headerLeft: () => (
            <TouchableOpacity 
              style={{ marginLeft: 15 }}
              onPress={() => {
                // This will be handled by the drawer automatically
              }}
            >
              <Text style={{ color: '#fff', fontSize: 18, fontWeight: 'bold' }}>☰</Text>
            </TouchableOpacity>
          ),
        }} 
      />
    </Drawer>
  );
}
