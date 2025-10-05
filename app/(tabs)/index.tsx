import { useRouter, usePathname } from 'expo-router';
import React from 'react'
import { Button, Text, View, StyleSheet, TouchableOpacity } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
    const router = useRouter();
    const pathname = usePathname();

    const backToMenu = () => {
        router.push('/');
    };
    
  return (
      <SafeAreaView style={styles.container}>
          <View style={styles.content}>
          <Text style={styles.title}>Home Screen</Text>
          <Text style={styles.activeIndicator}>Current Tab: Home (Active)</Text>
          <View style={styles.buttonContainer}>
            <Button title="Go to Details" onPress={() => router.push('/DetailPage')} />
            <Button title="Go to Settings Tab" onPress={() => router.push('/(tabs)/SettingScreen')} />
            <Button title="Go to Profile Tab" onPress={() => router.push('/(tabs)/ProfileScreen')} />
            
            <TouchableOpacity style={styles.menuButton} onPress={backToMenu}>
              <Text style={styles.menuButtonText}>← Back to Main Menu</Text>
            </TouchableOpacity>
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
  menuButton: {
    backgroundColor: '#8E8E93',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 15,
  },
  menuButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
  },
});
