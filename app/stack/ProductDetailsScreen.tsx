import { useRoute, useNavigation } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProductDetailsScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const router = useRouter();

  const { 
    productId, 
    productName, 
    productPrice, 
    productImage, 
    productDescription, 
    productCategory 
  } = route.params as any;

  const goBack = () => {
    navigation.goBack();
  };

  const showParamsInfo = () => {
    Alert.alert(
      'Received Parameters',
      `Product ID: ${productId}\nName: ${productName}\nPrice: ${productPrice}\nCategory: ${productCategory}`,
      [{ text: 'OK' }]
    );
  };

  const backToMenu = () => {
    router.push('/');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Product Details</Text>
        <Text style={styles.headerSubtitle}>useRoute() & useNavigation() Demo</Text>
        <View style={styles.headerButtons}>
          <TouchableOpacity style={styles.backButton} onPress={goBack}>
            <Text style={styles.backButtonText}>← Go Back</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuButton} onPress={backToMenu}>
            <Text style={styles.menuButtonText}>← Menu</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={styles.productContainer}>
            <View style={styles.productImageContainer}>
              <Text style={styles.productImage}>{productImage}</Text>
            </View>
            
            <Text style={styles.productName}>{productName}</Text>
            <Text style={styles.productPrice}>{productPrice}</Text>
            <Text style={styles.productCategory}>{productCategory}</Text>
            <Text style={styles.productDescription}>{productDescription}</Text>
          </View>

          <View style={styles.paramsContainer}>
            <Text style={styles.paramsTitle}>📋 Received Parameters:</Text>
            <View style={styles.paramItem}>
              <Text style={styles.paramLabel}>Product ID:</Text>
              <Text style={styles.paramValue}>{productId}</Text>
            </View>
            <View style={styles.paramItem}>
              <Text style={styles.paramLabel}>Product Name:</Text>
              <Text style={styles.paramValue}>{productName}</Text>
            </View>
            <View style={styles.paramItem}>
              <Text style={styles.paramLabel}>Price:</Text>
              <Text style={styles.paramValue}>{productPrice}</Text>
            </View>
            <View style={styles.paramItem}>
              <Text style={styles.paramLabel}>Category:</Text>
              <Text style={styles.paramValue}>{productCategory}</Text>
            </View>
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.actionButton} onPress={showParamsInfo}>
              <Text style={styles.actionButtonText}>Show Parameters Info</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.techContainer}>
            <Text style={styles.techTitle}>🔧 Technical Implementation:</Text>
            <Text style={styles.techText}>• useRoute() - Access route parameters</Text>
            <Text style={styles.techText}>• useNavigation() - Navigate between screens</Text>
            <Text style={styles.techText}>• Params passed from HomeScreen</Text>
            <Text style={styles.techText}>• Stack navigation with data flow</Text>
            <Text style={styles.techText}>• Type-safe parameter handling</Text>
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
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  productContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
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
    width: 100,
    height: 100,
    backgroundColor: '#f0f0f0',
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  productImage: {
    fontSize: 50,
  },
  productName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
    textAlign: 'center',
  },
  productPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#34C759',
    marginBottom: 10,
  },
  productCategory: {
    fontSize: 14,
    color: '#007AFF',
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 15,
  },
  productDescription: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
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
    fontSize: 18,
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
