import { useRouter, usePathname } from 'expo-router';
import React from 'react'
import { Button, Text, View, StyleSheet } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SettingScreen() {
    const router = useRouter();
    const pathname = usePathname();
  return (
      <SafeAreaView style={styles.container}>
          <View style={styles.content}>
          <Text style={styles.title}>Settings Screen</Text>
          <Text style={styles.activeIndicator}>Current Tab: Settings (Active)</Text>
          <View style={styles.buttonContainer}>
            <Button title="Go to Home Tab" onPress={() => router.push('/(tabs)/')} />
            <Button title="Go to Profile Tab" onPress={() => router.push('/(tabs)/ProfileScreen')} />
          </View>
    </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333',
  },
  buttonContainer: {
    gap: 15,
  },
  activeIndicator: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
});
