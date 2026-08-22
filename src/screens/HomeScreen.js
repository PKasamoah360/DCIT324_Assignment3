import React from 'react';
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  View
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View>
            <View style={styles.headerRow}>
              <View>
                <Text style={styles.eyebrow}>WELCOME TO</Text>
                <Text style={styles.title}>ShopEase</Text>
              </View>
              <View style={styles.iconCircle}>
                <Ionicons name="search-outline" size={21} color="#171717" />
              </View>
            </View>

            <Text style={styles.subtitle}>
              Discover simple, quality products for everyday life.
            </Text>

            <View style={styles.sectionRow}>
              <Text style={styles.sectionTitle}>Featured products</Text>
              <Text style={styles.count}>{products.length} items</Text>
            </View>
          </View>
        }
        renderItem={({ item }) => (
          <ProductCard
            image={item.image}
            name={item.name}
            price={item.price}
            rating={item.rating}
            onPress={() => navigation.navigate('ProductDetails', { product: item })}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F7F7F5'
  },
  content: {
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 24
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  eyebrow: {
    fontSize: 11,
    letterSpacing: 1.8,
    color: '#858580',
    fontWeight: '700'
  },
  title: {
    marginTop: 2,
    fontSize: 34,
    lineHeight: 40,
    color: '#171717',
    fontWeight: '800'
  },
  subtitle: {
    marginTop: 10,
    color: '#686864',
    fontSize: 14,
    lineHeight: 21,
    maxWidth: 300
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center'
  },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginTop: 28,
    marginBottom: 14
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#171717'
  },
  count: {
    color: '#898985',
    fontSize: 12,
    fontWeight: '600'
  },
  columnWrapper: {
    justifyContent: 'space-between'
  }
});