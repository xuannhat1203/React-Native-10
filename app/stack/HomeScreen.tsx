import { useNavigation, NavigationProp } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type StackParamList = {
  ProductDetails: {
    productId: number;
    productName: string;
    productPrice: string;
    productImage: string;
    productDescription: string;
    productCategory: string;
  };
};

export default function HomeScreen() {
  const navigation = useNavigation<NavigationProp<StackParamList>>();
  const router = useRouter();

  const products = [
    {
      id: 1,
      name: 'iPhone 15 Pro',
      price: '$999',
      image: '📱',
      description: 'Latest iPhone with A17 Pro chip',
      category: 'Smartphones',
    },
    {
      id: 2,
      name: 'MacBook Air M2',
      price: '$1199',
      image: '💻',
      description: 'Ultra-thin laptop with M2 chip',
      category: 'Laptops',
    },
    {
      id: 3,
      name: 'AirPods Pro',
      price: '$249',
      image: '🎧',
      description: 'Active noise cancellation',
      category: 'Audio',
    },
    {
      id: 4,
      name: 'Apple Watch Series 9',
      price: '$399',
      image: '⌚',
      description: 'Health monitoring smartwatch',
      category: 'Wearables',
    },
    {
      id: 5,
      name: 'iPad Pro',
      price: '$799',
      image: '📱',
      description: 'Professional tablet with M2 chip',
      category: 'Tablets',
    },
  ];

  const navigateToDetails = (product: any) => {
    navigation.navigate('ProductDetails', {
      productId: product.id,
      productName: product.name,
      productPrice: product.price,
      productImage: product.image,
      productDescription: product.description,
      productCategory: product.category,
    });
  };

  const backToMenu = () => {
    router.push('/');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Product Store</Text>
        <Text style={styles.headerSubtitle}>Stack Navigation with Params</Text>
        <TouchableOpacity style={styles.menuButton} onPress={backToMenu}>
          <Text style={styles.menuButtonText}>← Back to Main Menu</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.sectionTitle}>Featured Products</Text>
          <Text style={styles.sectionSubtitle}>Tap on any product to see details</Text>
          
          {products.map((product) => (
            <TouchableOpacity
              key={product.id}
              style={styles.productCard}
              onPress={() => navigateToDetails(product)}
            >
              <View style={styles.productImageContainer}>
                <Text style={styles.productImage}>{product.image}</Text>
              </View>
              <View style={styles.productInfo}>
                <Text style={styles.productName}>{product.name}</Text>
                <Text style={styles.productDescription}>{product.description}</Text>
                <Text style={styles.productCategory}>{product.category}</Text>
                <Text style={styles.productPrice}>{product.price}</Text>
              </View>
              <View style={styles.arrowContainer}>
                <Text style={styles.arrow}>→</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.infoContainer}>
          <Text style={styles.infoTitle}>📚 Navigation Features:</Text>
          <Text style={styles.infoText}>• useNavigation() - Navigate with params</Text>
          <Text style={styles.infoText}>• useRoute() - Receive params in destination</Text>
          <Text style={styles.infoText}>• Product ID, name, price passed to details</Text>
          <Text style={styles.infoText}>• Stack navigation with data flow</Text>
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
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
  },
  productCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  productImageContainer: {
    width: 60,
    height: 60,
    backgroundColor: '#f0f0f0',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  productImage: {
    fontSize: 30,
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  productDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
    lineHeight: 18,
  },
  productCategory: {
    fontSize: 12,
    color: '#007AFF',
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    alignSelf: 'flex-start',
    marginBottom: 5,
  },
  productPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#34C759',
  },
  arrowContainer: {
    marginLeft: 10,
  },
  arrow: {
    fontSize: 20,
    color: '#007AFF',
    fontWeight: 'bold',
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
