import { useRouter } from 'expo-router';
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function MessagesScreen() {
  const router = useRouter();

  const messages = [
    {
      id: 1,
      sender: 'John Doe',
      message: 'Chào bạn! Dạo này thế nào rồi?',
      time: '2 phút trước',
      unread: true,
      avatar: '👨‍💻',
    },
    {
      id: 2,
      sender: 'Jane Smith',
      message: 'Cảm ơn vì bài hướng dẫn nhé! Rất hữu ích.',
      time: '15 phút trước',
      unread: true,
      avatar: '👩‍💼',
    },
    {
      id: 3,
      sender: 'Mike Johnson',
      message: 'Chúng ta có thể hẹn gặp vào ngày mai không?',
      time: '1 giờ trước',
      unread: false,
      avatar: '👨‍🎓',
    },
    {
      id: 4,
      sender: 'Sarah Wilson',
      message: 'Dự án trông rất tuyệt vời đó!',
      time: '3 giờ trước',
      unread: false,
      avatar: '👩‍🎨',
    },
    {
      id: 5,
      sender: 'Alex Brown',
      message: 'Nếu cần giúp gì thì cứ nói nhé.',
      time: '1 ngày trước',
      unread: false,
      avatar: '👨‍🔬',
    },
  ];

  const backToMenu = () => {
    router.push('/');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>💬 Tin nhắn</Text>
        <Text style={styles.headerSubtitle}>Demo điều hướng lồng nhau</Text>
        <TouchableOpacity style={styles.menuButton} onPress={backToMenu}>
          <Text style={styles.menuButtonText}>← Quay lại menu chính</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={styles.infoContainer}>
            <Text style={styles.infoTitle}>🏗️ Cấu trúc điều hướng:</Text>
            <Text style={styles.infoText}>• Trình điều hướng Tab (gốc) → Tab Tin nhắn</Text>
            <Text style={styles.infoText}>• Tab Tin nhắn → Màn hình đơn giản</Text>
            <Text style={styles.infoText}>• Không có Stack lồng trong Tin nhắn</Text>
            <Text style={styles.infoText}>• So sánh với cấu trúc của Tab Bảng tin</Text>
          </View>

          <Text style={styles.sectionTitle}>Tin nhắn gần đây</Text>
          <Text style={styles.sectionSubtitle}>Chạm vào tin nhắn để xem chi tiết</Text>
          
          {messages.map((message) => (
            <TouchableOpacity
              key={message.id}
              style={[
                styles.messageCard,
                message.unread && styles.unreadMessage
              ]}
            >
              <View style={styles.messageHeader}>
                <Text style={styles.messageAvatar}>{message.avatar}</Text>
                <View style={styles.messageInfo}>
                  <Text style={[
                    styles.messageSender,
                    message.unread && styles.unreadText
                  ]}>
                    {message.sender}
                  </Text>
                  <Text style={styles.messageTime}>{message.time}</Text>
                </View>
                {message.unread && <View style={styles.unreadDot} />}
              </View>
              
              <Text style={[
                styles.messageText,
                message.unread && styles.unreadText
              ]}>
                {message.message}
              </Text>
            </TouchableOpacity>
          ))}

          <View style={styles.comparisonContainer}>
            <Text style={styles.comparisonTitle}>📊 So sánh điều hướng:</Text>
            <View style={styles.comparisonItem}>
              <Text style={styles.comparisonLabel}>Tab Bảng tin:</Text>
              <Text style={styles.comparisonValue}>Tab → Stack → Danh sách → Chi tiết</Text>
            </View>
            <View style={styles.comparisonItem}>
              <Text style={styles.comparisonLabel}>Tab Tin nhắn:</Text>
              <Text style={styles.comparisonValue}>Tab → Màn hình đơn</Text>
            </View>
            <Text style={styles.comparisonNote}>
              Điều này cho thấy các tab khác nhau có thể có độ phức tạp 
              điều hướng khác nhau trong cùng một ứng dụng.
            </Text>
          </View>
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
    backgroundColor: 'white',
    padding: 20,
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
    marginBottom: 15,
  },
  menuButton: {
    backgroundColor: '#8E8E93',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  menuButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  infoContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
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
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
  },
  messageCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  unreadMessage: {
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
  },
  messageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  messageAvatar: {
    fontSize: 30,
    marginRight: 15,
  },
  messageInfo: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  messageSender: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  unreadText: {
    fontWeight: 'bold',
  },
  messageTime: {
    fontSize: 12,
    color: '#666',
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#007AFF',
    marginLeft: 10,
  },
  messageText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  comparisonContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  comparisonTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  comparisonItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  comparisonLabel: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  comparisonValue: {
    fontSize: 14,
    color: '#333',
    fontWeight: 'bold',
  },
  comparisonNote: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginTop: 15,
    fontStyle: 'italic',
  },
});
