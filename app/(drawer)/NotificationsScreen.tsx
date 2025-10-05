import { useNavigation } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function NotificationsScreen() {
  const navigation = useNavigation();
  const router = useRouter();

  const openDrawer = () => {
    navigation.openDrawer();
  };

  const backToMenu = () => {
    router.push('/');
  };

  const notifications = [
    { id: 1, title: 'Chào mừng đến với Drawer Navigation!', time: '2 phút trước', unread: true },
    { id: 2, title: 'Tính năng mới: Vuốt để mở drawer', time: '1 giờ trước', unread: true },
    { id: 3, title: 'Hoàn thành hướng dẫn điều hướng', time: '3 giờ trước', unread: false },
    { id: 4, title: 'Có bản cập nhật ứng dụng', time: '1 ngày trước', unread: false },
    { id: 5, title: 'Cài đặt đã được cập nhật', time: '2 ngày trước', unread: false },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Thông báo</Text>
        <View style={styles.headerButtons}>
          <TouchableOpacity style={styles.drawerButton} onPress={openDrawer}>
            <Text style={styles.drawerButtonText}>☰ Menu</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuButton} onPress={backToMenu}>
            <Text style={styles.menuButtonText}>← Menu</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.scrollView}>
        <View style={styles.content}>
          {notifications.map((notification) => (
            <View 
              key={notification.id} 
              style={[
                styles.notificationItem,
                notification.unread && styles.unreadNotification
              ]}
            >
              <View style={styles.notificationContent}>
                <Text style={[
                  styles.notificationTitle,
                  notification.unread && styles.unreadText
                ]}>
                  {notification.title}
                </Text>
                <Text style={styles.notificationTime}>{notification.time}</Text>
              </View>
              {notification.unread && <View style={styles.unreadDot} />}
            </View>
          ))}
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  drawerButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 6,
  },
  drawerButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  headerButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  menuButton: {
    backgroundColor: '#8E8E93',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
  },
  menuButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  notificationItem: {
    backgroundColor: 'white',
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  unreadNotification: {
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
  },
  notificationContent: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: 16,
    color: '#333',
    marginBottom: 5,
    lineHeight: 22,
  },
  unreadText: {
    fontWeight: 'bold',
  },
  notificationTime: {
    fontSize: 12,
    color: '#999',
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#007AFF',
    marginLeft: 10,
  },
});
