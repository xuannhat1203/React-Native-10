import { useNavigation } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type FeedStackParamList = {
  FeedDetailScreen: {
    feedId: number;
    title: string;
    summary: string;
    author: string;
    time: string;
    likes: number;
    comments: number;
    category: string;
    image: string;
  };
};

export default function FeedListScreen() {
  const navigation = useNavigation<import('@react-navigation/native').NavigationProp<FeedStackParamList>>();
  const router = useRouter();

  const feedItems = [
    {
      id: 1,
      title: 'React Native Navigation Tutorial',
      summary: 'Learn how to implement nested navigators in React Native applications...',
      author: 'John Doe',
      time: '2 hours ago',
      likes: 42,
      comments: 8,
      category: 'Tutorial',
      image: '📚',
    },
    {
      id: 2,
      title: 'New Features in Expo Router',
      summary: 'Discover the latest updates and improvements in Expo Router v6...',
      author: 'Jane Smith',
      time: '4 hours ago',
      likes: 28,
      comments: 12,
      category: 'News',
      image: '🚀',
    },
    {
      id: 3,
      title: 'Mobile App Performance Tips',
      summary: 'Best practices for optimizing React Native app performance...',
      author: 'Mike Johnson',
      time: '6 hours ago',
      likes: 35,
      comments: 5,
      category: 'Tips',
      image: '⚡',
    },
    {
      id: 4,
      title: 'UI/UX Design Patterns',
      summary: 'Common design patterns for mobile applications and their implementation...',
      author: 'Sarah Wilson',
      time: '8 hours ago',
      likes: 19,
      comments: 3,
      category: 'Design',
      image: '🎨',
    },
    {
      id: 5,
      title: 'State Management Solutions',
      summary: 'Comparing Redux, Zustand, and Context API for React Native...',
      author: 'Alex Brown',
      time: '12 hours ago',
      likes: 31,
      comments: 7,
      category: 'Technical',
      image: '🔧',
    },
  ];

  const navigateToDetail = (item: any) => {
    navigation.navigate('FeedDetailScreen', {
      feedId: item.id,
      title: item.title,
      summary: item.summary,
      author: item.author,
      time: item.time,
      likes: item.likes,
      comments: item.comments,
      category: item.category,
      image: item.image,
    });
  };

  const backToMenu = () => {
    router.push('/');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>📰 Danh sách bảng tin</Text>
            <Text style={styles.headerSubtitle}>Demo điều hướng lồng nhau</Text>
            <TouchableOpacity style={styles.menuButton} onPress={backToMenu}>
              <Text style={styles.menuButtonText}>← Quay lại menu chính</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.infoContainer}>
            <Text style={styles.infoTitle}>🏗️ Cấu trúc điều hướng lồng nhau:</Text>
            <Text style={styles.infoText}>• Tab Navigator (Gốc) → Bảng tin & Tin nhắn</Text>
            <Text style={styles.infoText}>• Tab Bảng tin → Stack Navigator</Text>
            <Text style={styles.infoText}>• Stack: Danh sách → Chi tiết</Text>
            <Text style={styles.infoText}>• Điều hướng sâu trong tabs</Text>
          </View>

          <Text style={styles.sectionTitle}>Bài viết mới nhất</Text>
          <Text style={styles.sectionSubtitle}>Chạm vào bài viết để xem chi tiết</Text>
          
          {feedItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.feedCard}
              onPress={() => navigateToDetail(item)}
            >
              <View style={styles.feedHeader}>
                <Text style={styles.feedImage}>{item.image}</Text>
                <View style={styles.feedInfo}>
                  <Text style={styles.feedTitle}>{item.title}</Text>
                  <Text style={styles.feedSummary}>{item.summary}</Text>
                </View>
                <Text style={styles.arrow}>→</Text>
              </View>
              
              <View style={styles.feedMeta}>
                <View style={styles.metaItem}>
                  <Text style={styles.metaLabel}>Tác giả:</Text>
                  <Text style={styles.metaValue}>{item.author}</Text>
                </View>
                <View style={styles.metaItem}>
                  <Text style={styles.metaLabel}>Thời gian:</Text>
                  <Text style={styles.metaValue}>{item.time}</Text>
                </View>
                <View style={styles.metaItem}>
                  <Text style={styles.metaLabel}>Danh mục:</Text>
                  <Text style={styles.categoryTag}>{item.category}</Text>
                </View>
              </View>

              <View style={styles.feedStats}>
                <View style={styles.statItem}>
                  <Text style={styles.statIcon}>👍</Text>
                  <Text style={styles.statValue}>{item.likes}</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statIcon}>💬</Text>
                  <Text style={styles.statValue}>{item.comments}</Text>
                </View>
              </View>
            </TouchableOpacity>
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
  feedCard: {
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
  feedHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  feedImage: {
    fontSize: 30,
    marginRight: 15,
  },
  feedInfo: {
    flex: 1,
  },
  feedTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
    lineHeight: 20,
  },
  feedSummary: {
    fontSize: 14,
    color: '#666',
    lineHeight: 18,
  },
  arrow: {
    fontSize: 20,
    color: '#007AFF',
    fontWeight: 'bold',
    marginLeft: 10,
  },
  feedMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaLabel: {
    fontSize: 12,
    color: '#666',
    marginRight: 5,
  },
  metaValue: {
    fontSize: 12,
    color: '#333',
    fontWeight: '500',
  },
  categoryTag: {
    fontSize: 12,
    color: '#007AFF',
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    fontWeight: '500',
  },
  feedStats: {
    flexDirection: 'row',
    gap: 20,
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
});
