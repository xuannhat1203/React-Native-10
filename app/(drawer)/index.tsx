import { useNavigation } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const navigation = useNavigation();
  const router = useRouter();

  const openDrawer = () => {
    navigation.openDrawer();
  };

  const backToMenu = () => {
    router.push('/');
  };

  const showDrawerInfo = () => {
    Alert.alert(
      'Drawer Navigation',
      'Bạn có thể mở drawer bằng cách:\n• Vuốt từ cạnh trái màn hình\n• Nhấn nút menu ở header\n• Nhấn nút "Open Drawer" bên dưới',
      [{ text: 'OK' }]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Màn hình chính</Text>
        <Text style={styles.subtitle}>Demo điều hướng Drawer</Text>
        
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.button} onPress={openDrawer}>
            <Text style={styles.buttonText}>Mở Drawer</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.infoButton} onPress={showDrawerInfo}>
            <Text style={styles.infoButtonText}>Cách sử dụng Drawer?</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuButton} onPress={backToMenu}>
            <Text style={styles.menuButtonText}>← Quay lại menu chính</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.infoContainer}>
          <Text style={styles.infoTitle}>Tính năng điều hướng Drawer:</Text>
          <Text style={styles.infoText}>• Vuốt từ cạnh trái để mở</Text>
          <Text style={styles.infoText}>• Chạm nút menu ở header</Text>
          <Text style={styles.infoText}>• Lập trình với navigation.openDrawer()</Text>
          <Text style={styles.infoText}>• Điều hướng đến Trang chủ và Thông báo</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    color: '#666',
    marginBottom: 40,
  },
  buttonContainer: {
    width: '100%',
    marginBottom: 40,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
    marginBottom: 15,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  infoButton: {
    backgroundColor: '#34C759',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
    alignItems: 'center',
  },
  infoButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
  },
  menuButton: {
    backgroundColor: '#8E8E93',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  menuButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
  },
  infoContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
    lineHeight: 20,
  },
});
