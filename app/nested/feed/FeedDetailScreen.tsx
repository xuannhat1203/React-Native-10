import { useRoute, useNavigation } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function FeedDetailScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const router = useRouter();
  const { 
    feedId, 
    title, 
    summary, 
    author, 
    time, 
    likes, 
    comments, 
    category, 
    image 
  } = route.params as any;

  const goBack = () => {
    navigation.goBack();
  };

  const showNavigationInfo = () => {
    Alert.alert(
      'Nested Navigation Info',
      `Current Navigation Path:\nTab Navigator → Feed Tab → Stack Navigator → FeedDetailScreen\n\nReceived Parameters:\nFeed ID: ${feedId}\nTitle: ${title}`,
      [{ text: 'OK' }]
    );
  };

  const backToMenu = () => {
    router.push('/');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>

          <View style={styles.header}>
            <Text style={styles.headerTitle}>📄 Chi tiết bảng tin</Text>
            <Text style={styles.headerSubtitle}>Demo điều hướng lồng nhau</Text>
            <View style={styles.headerButtons}>
              <TouchableOpacity style={styles.backButton} onPress={goBack}>
                <Text style={styles.backButtonText}>← Quay lại</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.menuButton} onPress={backToMenu}>
                <Text style={styles.menuButtonText}>← Menu</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.navInfoContainer}>
            <Text style={styles.navInfoTitle}>🏗️ Cấu trúc điều hướng:</Text>
            <Text style={styles.navInfoText}>Tab Navigator (Gốc)</Text>
            <Text style={styles.navInfoText}>└── Tab Bảng tin</Text>
            <Text style={styles.navInfoText}>    └── Stack Navigator</Text>
            <Text style={styles.navInfoText}>        ├── Danh sách bảng tin (index)</Text>
            <Text style={styles.navInfoText}>        └── Chi tiết bảng tin (hiện tại)</Text>
          </View>


          <View style={styles.articleContainer}>
            <View style={styles.articleHeader}>
              <Text style={styles.articleImage}>{image}</Text>
              <View style={styles.articleMeta}>
                <Text style={styles.articleTitle}>{title}</Text>
                <View style={styles.articleInfo}>
                  <Text style={styles.articleAuthor}>By {author}</Text>
                  <Text style={styles.articleTime}>{time}</Text>
                </View>
                <Text style={styles.articleCategory}>{category}</Text>
              </View>
            </View>

            <View style={styles.articleContent}>
              <Text style={styles.contentTitle}>Tóm tắt bài viết</Text>
              <Text style={styles.contentText}>{summary}</Text>
              <Text style={styles.contentText}>
                Đây là chế độ xem chi tiết của mục bảng tin. Trong ứng dụng thực tế, 
                đây sẽ chứa nội dung bài viết đầy đủ, hình ảnh và các 
                yếu tố media phong phú khác. Cấu trúc điều hướng lồng nhau cho phép 
                người dùng điều hướng sâu vào nội dung trong khi duy trì 
                ngữ cảnh điều hướng dựa trên tab.
              </Text>
              <Text style={styles.contentText}>
                Stack Navigator trong tab Bảng tin cung cấp luồng tự nhiên 
                từ chế độ xem danh sách đến chế độ xem chi tiết, với 
                điều hướng quay lại phù hợp và truyền tham số giữa các màn hình.
              </Text>
            </View>

            <View style={styles.articleStats}>
              <View style={styles.statItem}>
                <Text style={styles.statIcon}>👍</Text>
                <Text style={styles.statValue}>{likes} lượt thích</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statIcon}>💬</Text>
                <Text style={styles.statValue}>{comments} bình luận</Text>
              </View>
            </View>
          </View>
          <View style={styles.paramsContainer}>
            <Text style={styles.paramsTitle}>📋 Tham số đã nhận:</Text>
            <View style={styles.paramItem}>
              <Text style={styles.paramLabel}>ID Bảng tin:</Text>
              <Text style={styles.paramValue}>{feedId}</Text>
            </View>
            <View style={styles.paramItem}>
              <Text style={styles.paramLabel}>Tiêu đề:</Text>
              <Text style={styles.paramValue}>{title}</Text>
            </View>
            <View style={styles.paramItem}>
              <Text style={styles.paramLabel}>Tác giả:</Text>
              <Text style={styles.paramValue}>{author}</Text>
            </View>
            <View style={styles.paramItem}>
              <Text style={styles.paramLabel}>Danh mục:</Text>
              <Text style={styles.paramValue}>{category}</Text>
            </View>
          </View>
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.actionButton} onPress={showNavigationInfo}>
              <Text style={styles.actionButtonText}>Hiển thị thông tin điều hướng</Text>
            </TouchableOpacity>
          </View>

   
          <View style={styles.techContainer}>
            <Text style={styles.techTitle}>🔧 Triển khai kỹ thuật:</Text>
            <Text style={styles.techText}>• Tab + Stack Navigators lồng nhau</Text>
            <Text style={styles.techText}>• Điều hướng sâu trong tabs</Text>
            <Text style={styles.techText}>• Truyền tham số giữa các màn hình</Text>
            <Text style={styles.techText}>• Hooks useRoute() & useNavigation()</Text>
            <Text style={styles.techText}>• Kiến trúc điều hướng phức tạp</Text>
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
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  header: {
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
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 15,
  },
  headerButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  backButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  backButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
  },
  menuButton: {
    backgroundColor: '#8E8E93',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  menuButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
  },
  navInfoContainer: {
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
  navInfoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  navInfoText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 2,
    fontFamily: 'monospace',
  },
  articleContainer: {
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
  articleHeader: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  articleImage: {
    fontSize: 50,
    marginRight: 15,
  },
  articleMeta: {
    flex: 1,
  },
  articleTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
    lineHeight: 24,
  },
  articleInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  articleAuthor: {
    fontSize: 14,
    color: '#666',
  },
  articleTime: {
    fontSize: 14,
    color: '#666',
  },
  articleCategory: {
    fontSize: 12,
    color: '#007AFF',
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  articleContent: {
    marginBottom: 20,
  },
  contentTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  contentText: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
    marginBottom: 15,
  },
  articleStats: {
    flexDirection: 'row',
    gap: 20,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statIcon: {
    fontSize: 16,
    marginRight: 5,
  },
  statValue: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  paramsContainer: {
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
  paramsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  paramItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  paramLabel: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  paramValue: {
    fontSize: 14,
    color: '#333',
    fontWeight: 'bold',
  },
  buttonContainer: {
    marginBottom: 20,
  },
  actionButton: {
    backgroundColor: '#34C759',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
    alignItems: 'center',
  },
  actionButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  techContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  techTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  techText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 5,
  },
});
