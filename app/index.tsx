import { useRouter } from 'expo-router';
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function MainMenu() {
  const router = useRouter();

  const navigationOptions = [
    {
      id: 'nested',
      title: 'Điều hướng lồng nhau',
      subtitle: 'Bài 4: Tab + Stack Navigators lồng nhau',
      description: 'Tab Navigator gốc với Stack Navigator trong tab Bảng tin',
      color: '#9C27B0',
      icon: '🏗️',
      route: '/nested',
    },
    {
      id: 'drawer',
      title: 'Điều hướng Drawer',
      subtitle: 'Bài 3: Drawer Navigator với Trang chủ & Thông báo',
      description: 'Menu điều hướng ẩn bên trái với 2 lựa chọn',
      color: '#007AFF',
      icon: '📱',
      route: '/(drawer)',
    },
    {
      id: 'tabs',
      title: 'Điều hướng Tab', 
      subtitle: 'Bài 2: Tab Navigator với 3 màn hình',
      description: 'Điều hướng với tabs ở dưới cùng',
      color: '#34C759',
      icon: '📋',
      route: '/(tabs)',
    },
    {
      id: 'stack',
      title: 'Điều hướng Stack',
      subtitle: 'Bài 1: Stack Navigator với Tham số',
      description: 'Điều hướng với truyền tham số giữa màn hình',
      color: '#FF9500',
      icon: '📚',
      route: '/stack/HomeScreen',
    },
  ];

  const navigateTo = (route: string) => {
    router.push(route as any);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Điều hướng React Native</Text>
        <Text style={styles.headerSubtitle}>Chọn loại điều hướng để xem</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {navigationOptions.map((option) => (
            <TouchableOpacity
              key={option.id}
              style={[styles.optionCard, { borderLeftColor: option.color }]}
              onPress={() => navigateTo(option.route)}
            >
              <View style={styles.optionHeader}>
                <Text style={styles.optionIcon}>{option.icon}</Text>
                <View style={styles.optionTextContainer}>
                  <Text style={styles.optionTitle}>{option.title}</Text>
                  <Text style={styles.optionSubtitle}>{option.subtitle}</Text>
                </View>
              </View>
              <Text style={styles.optionDescription}>{option.description}</Text>
              <View style={[styles.optionButton, { backgroundColor: option.color }]}>
                <Text style={styles.optionButtonText}>Xem Demo →</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.infoContainer}>
          <Text style={styles.infoTitle}>📚 Hướng dẫn sử dụng:</Text>
          <Text style={styles.infoText}>• Tap vào card để xem demo navigation</Text>
          <Text style={styles.infoText}>• Mỗi loại có cách sử dụng khác nhau</Text>
          <Text style={styles.infoText}>• Có thể quay lại menu này từ bất kỳ đâu</Text>
          <Text style={styles.infoText}>• Test đầy đủ các tính năng navigation</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    padding: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#666',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  optionCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  optionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  optionIcon: {
    fontSize: 32,
    marginRight: 15,
  },
  optionTextContainer: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 2,
  },
  optionSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  optionDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 15,
  },
  optionButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  optionButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  infoContainer: {
    backgroundColor: 'white',
    margin: 20,
    padding: 20,
    borderRadius: 12,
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
    lineHeight: 20,
    marginBottom: 5,
  },
});